from rest_framework import permissions, viewsets

from .models import Group
from .serializers import GroupSerializer, GroupTreeSerializer


class GroupViewSet(viewsets.ModelViewSet):
    """
    GET /api/groups/ — list (flat)
    GET /api/groups/?tree=1 — roots with nested children
    POST/PATCH/DELETE — authenticated (read-only for anonymous)
    """

    queryset = Group.objects.all()
    serializer_class = GroupSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_serializer_class(self):
        if self.action in ('create', 'update', 'partial_update'):
            return GroupSerializer
        if self.action == 'list' and self.request.query_params.get('tree') == '1':
            return GroupTreeSerializer
        return GroupSerializer

    def get_queryset(self):
        qs = Group.objects.all().order_by('name')
        if self.action == 'list' and self.request.query_params.get('tree') == '1':
            return qs.filter(parent__isnull=True)
        return qs
