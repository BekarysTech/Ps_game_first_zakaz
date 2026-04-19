from django.db.models import Count, Q  # pyright: ignore[reportMissingImports]
from rest_framework import permissions, serializers, status, viewsets  # pyright: ignore[reportMissingImports]
from rest_framework.decorators import action  # pyright: ignore[reportMissingImports]
from rest_framework.response import Response  # pyright: ignore[reportMissingImports]

from .models import Poll
from .serializers import (
    PollCreateSerializer,
    PollDetailSerializer,
    PollListSerializer,
    VoteCreateSerializer,
)


def _polls_queryset_for_user(user):
    """
    - Poll with zero visible_groups → visible to everyone (including anonymous list).
    - Poll with groups → only users in at least one of those groups (must be authenticated).
    - Staff/superuser → all polls.
    """
    qs = Poll.objects.select_related('created_by').prefetch_related('options', 'visible_groups')
    if user.is_superuser:
        return qs
    qs = qs.annotate(_gcount=Count('visible_groups'))
    if user.is_anonymous:
        return qs.filter(_gcount=0)
    user_group_ids = user.member_of_groups.values_list('id', flat=True)
    return (
        qs.filter(Q(_gcount=0) | Q(visible_groups__in=user_group_ids))
        .distinct()
    )


class PollViewSet(viewsets.ModelViewSet):
    http_method_names = ['get', 'post', 'head', 'options']

    def get_queryset(self):
        return _polls_queryset_for_user(self.request.user)

    def get_serializer_class(self):
        if self.action == 'create':
            return PollCreateSerializer
        if self.action == 'retrieve':
            return PollDetailSerializer
        return PollListSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.IsAuthenticated()]
        if self.action == 'vote':
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        serializer.save()

    @action(detail=True, methods=['post'], url_path='vote')
    def vote(self, request, pk=None):
        poll = self.get_object()
        ser = VoteCreateSerializer(
            data=request.data,
            context={'request': request, 'poll': poll},
        )
        ser.is_valid(raise_exception=True)
        try:
            ser.save_vote(request.user)
        except serializers.ValidationError as exc:
            return Response(exc.detail, status=status.HTTP_400_BAD_REQUEST)
        poll.refresh_from_db()
        return Response(
            {'detail': 'Vote recorded.', 'poll': PollDetailSerializer(poll).data},
            status=status.HTTP_200_OK,
        )
