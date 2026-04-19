from django.db import transaction  # pyright: ignore[reportMissingImports]
from django.db.models import F  # pyright: ignore[reportMissingImports]
from rest_framework import serializers  # pyright: ignore[reportMissingImports]

from groups.models import Group

from .models import Option, Poll, Vote


class OptionReadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Option
        fields = ('id', 'text', 'votes_count')


class PollListSerializer(serializers.ModelSerializer):
    """List view — light payload."""

    options = OptionReadSerializer(many=True, read_only=True)
    visible_group_ids = serializers.SerializerMethodField()

    class Meta:
        model = Poll
        fields = (
            'id',
            'title',
            'created_at',
            'created_by',
            'options',
            'visible_group_ids',
        )
        read_only_fields = fields

    def get_visible_group_ids(self, obj: Poll):
        return list(obj.visible_groups.values_list('id', flat=True))


class PollDetailSerializer(PollListSerializer):
    pass


class PollCreateSerializer(serializers.ModelSerializer):
    options = serializers.ListField(
        child=serializers.CharField(max_length=500, allow_blank=False),
        min_length=2,
        write_only=True,
    )
    visible_group_ids = serializers.ListField(
        child=serializers.IntegerField(min_value=1),
        required=False,
        allow_empty=True,
        write_only=True,
    )

    class Meta:
        model = Poll
        fields = ('title', 'options', 'visible_group_ids')

    def validate_visible_group_ids(self, ids: list[int]):
        if not ids:
            return []
        existing = set(Group.objects.filter(id__in=ids).values_list('id', flat=True))
        missing = set(ids) - existing
        if missing:
            raise serializers.ValidationError(f'Unknown group ids: {sorted(missing)}')
        return ids

    @transaction.atomic
    def create(self, validated_data):
        options_texts = validated_data.pop('options')
        group_ids = validated_data.pop('visible_group_ids', [])
        request = self.context['request']
        poll = Poll.objects.create(created_by=request.user, **validated_data)
        Option.objects.bulk_create(
            [Option(poll=poll, text=t.strip()) for t in options_texts],
        )
        if group_ids:
            poll.visible_groups.set(group_ids)
        return poll

    def to_representation(self, instance):
        return PollDetailSerializer(instance, context=self.context).data


class VoteCreateSerializer(serializers.Serializer):
    option_id = serializers.IntegerField(min_value=1)

    def validate(self, attrs):
        poll: Poll = self.context['poll']
        option_id = attrs['option_id']
        try:
            option = Option.objects.get(pk=option_id, poll=poll)
        except Option.DoesNotExist:
            raise serializers.ValidationError({'option_id': 'Option does not belong to this poll.'})
        attrs['option'] = option
        return attrs

    @transaction.atomic
    def save_vote(self, user):
        poll: Poll = self.context['poll']
        option: Option = Option.objects.select_for_update().get(
            pk=self.validated_data['option'].pk,
        )
        if Vote.objects.filter(user=user, poll=poll).exists():
            raise serializers.ValidationError(
                {'detail': 'You have already voted in this poll.'},
            )
        Vote.objects.create(user=user, poll=poll, option=option)
        Option.objects.filter(pk=option.pk).update(votes_count=F('votes_count') + 1)
        option.refresh_from_db()
        return option
