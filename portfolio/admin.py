from django.contrib import admin
from .models import Skill, Experience, Project, Certification, BlogPost, ContactMessage

# Customize admin site header
admin.site.site_header = "Balakrishna — Portfolio Admin"
admin.site.site_title = "Portfolio Admin"
admin.site.index_title = "Manage Portfolio Content"


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'proficiency', 'order']
    list_filter = ['category']
    list_editable = ['proficiency', 'order']
    ordering = ['category', 'order']


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ['job_title', 'company', 'start_date', 'end_date', 'is_current']
    list_filter = ['is_current']
    ordering = ['-start_date']


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'is_featured', 'order', 'created_at']
    list_filter = ['is_featured']
    list_editable = ['is_featured', 'order']
    prepopulated_fields = {}


@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = ['name', 'organization', 'year', 'order']
    list_editable = ['order']
    ordering = ['order', '-year']


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ['title', 'is_published', 'created_at']
    list_filter = ['is_published']
    prepopulated_fields = {'slug': ('title',)}
    list_editable = ['is_published']


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'sent_at', 'is_read']
    list_filter = ['is_read']
    list_editable = ['is_read']
    readonly_fields = ['name', 'email', 'message', 'sent_at']
    ordering = ['-sent_at']
