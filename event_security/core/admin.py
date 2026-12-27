from django.contrib import admin
from django.utils.html import format_html
from .models import MessageLog, TeamMember


@admin.register(MessageLog)
class MessageLogAdmin(admin.ModelAdmin):
    list_display = ('recipient', 'method', 'status', 'sent_at')
    list_filter = ('method', 'status', 'sent_at')
    search_fields = ('recipient__username', 'content')
    readonly_fields = ('sent_at',)


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ('preview', 'name', 'role', 'badge', 'order', 'is_active')
    list_display_links = ('preview', 'name')
    list_editable = ('order', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('name', 'role', 'badge')
    ordering = ('order', 'id')

    @admin.display(description="Photo")
    def preview(self, obj):
        url = obj.image_url
        if url:
            return format_html(
                '<img src="{}" style="width:44px;height:44px;border-radius:50%;object-fit:cover;" />',
                url
            )
        return "—"