from rest_framework import serializers

from .models import Group


class GroupSerializer(serializers.ModelSerializer):
    parent_id = serializers.PrimaryKeyRelatedField(
        queryset=Group.objects.all(),
        source='parent',
        allow_null=True,
        required=False,
    )

    class Meta:
        model = Group
        fields = ('id', 'name', 'parent_id', 'created_at')
        read_only_fields = ('created_at',)


class GroupTreeSerializer(serializers.ModelSerializer):
    """Nested children for read-only tree responses."""

    children = serializers.SerializerMethodField()

    class Meta:
        model = Group
        fields = ('id', 'name', 'parent', 'created_at', 'children')

    def get_children(self, obj: Group):
        qs = obj.children.all().order_by('name')
        return GroupTreeSerializer(qs, many=True).data
