from django.conf import settings
from django.db import models


class Poll(models.Model):
    title = models.CharField(max_length=500)
    created_at = models.DateTimeField(auto_now_add=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='polls_created',
    )
    visible_groups = models.ManyToManyField(
        'groups.Group',
        blank=True,
        related_name='polls',
    )

    class Meta:
        ordering = ['-created_at']

    def __str__(self) -> str:
        return self.title[:80]


class Option(models.Model):
    poll = models.ForeignKey(Poll, on_delete=models.CASCADE, related_name='options')
    text = models.CharField(max_length=500)
    votes_count = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['id']

    def __str__(self) -> str:
        return f'{self.poll_id}: {self.text[:40]}'


class Vote(models.Model):
    """One vote per user per poll; option must belong to that poll."""

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='poll_votes',
    )
    poll = models.ForeignKey(Poll, on_delete=models.CASCADE, related_name='votes')
    option = models.ForeignKey(Option, on_delete=models.CASCADE, related_name='votes')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['user', 'poll'], name='unique_vote_per_user_per_poll'),
        ]

    def __str__(self) -> str:
        return f'{self.user_id} → poll {self.poll_id}'
