from django.db import models


class MessageLog(models.Model):
    sender = models.CharField(max_length=255, blank=True, null=True)
    recipient = models.CharField(max_length=255)
    content = models.TextField()
    sent_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(
        max_length=10,
        choices=(('sent', 'Sent'), ('failed', 'Failed'), ('received', 'Received'))
    )
    method = models.CharField(
        max_length=10,
        choices=(('email', 'Email'), ('sms', 'SMS'))
    )
    direction = models.CharField(
        max_length=10,
        choices=(('incoming', 'Incoming'), ('outgoing', 'Outgoing'))
    )

    def __str__(self):
        return f"Message to {self.recipient} at {self.sent_at}"


# ============================================================
# TEAM MEMBERS (Managed from Django Admin)
# ============================================================
class TeamMember(models.Model):
    name = models.CharField(max_length=120)
    role = models.CharField(max_length=120, help_text="e.g. Chief Security Officer")
    badge = models.CharField(
        max_length=40, blank=True, null=True,
        help_text="Short label on photo, e.g. Leadership, Operations, Personnel"
    )
    photo = models.ImageField(upload_to="team/", blank=True, null=True)
    photo_url = models.URLField(
        blank=True, null=True,
        help_text="Optional external image URL if no file is uploaded"
    )
    order = models.PositiveIntegerField(default=0, help_text="Lower number appears first")
    is_active = models.BooleanField(default=True, help_text="Uncheck to hide from About page")

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.name} — {self.role}"

    @property
    def image_url(self):
        if self.photo:
            return self.photo.url
        if self.photo_url:
            return self.photo_url
        return ""

    @property
    def initial(self):
        return self.name.strip()[:1].upper() if self.name else "?"