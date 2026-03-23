from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from django.core.mail import send_mail
from django.conf import settings
from django.http import FileResponse, Http404
import os

from .models import Skill, Experience, Project, Certification, BlogPost, ContactMessage
from .forms import ContactForm


def home(request):
    """Home page with hero section and featured projects."""
    featured_projects = Project.objects.filter(is_featured=True)[:3]
    skills = Skill.objects.all()
    context = {
        'featured_projects': featured_projects,
        'skills': skills,
    }
    return render(request, 'portfolio/home.html', context)


def about(request):
    """About page with professional summary and education."""
    return render(request, 'portfolio/about.html')


def skills(request):
    """Skills page grouped by category."""
    skill_categories = {}
    for skill in Skill.objects.all():
        cat = skill.get_category_display()
        skill_categories.setdefault(cat, []).append(skill)
    return render(request, 'portfolio/skills.html', {'skill_categories': skill_categories})


def experience(request):
    """Experience timeline page."""
    experiences = Experience.objects.all()
    return render(request, 'portfolio/experience.html', {'experiences': experiences})


def projects(request):
    """Projects portfolio page."""
    all_projects = Project.objects.all()
    return render(request, 'portfolio/projects.html', {'projects': all_projects})


def certifications(request):
    """Certifications page."""
    certs = Certification.objects.all()
    return render(request, 'portfolio/certifications.html', {'certifications': certs})


def blog(request):
    """Blog listing page."""
    posts = BlogPost.objects.filter(is_published=True)
    return render(request, 'portfolio/blog.html', {'posts': posts})


def blog_detail(request, slug):
    """Single blog post page."""
    post = get_object_or_404(BlogPost, slug=slug, is_published=True)
    return render(request, 'portfolio/blog_detail.html', {'post': post})


def contact(request):
    """Contact page with form submission."""
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            contact_msg = form.save()
            # Send email notification
            try:
                send_mail(
                    subject=f"Portfolio Contact: {contact_msg.name}",
                    message=f"Name: {contact_msg.name}\nEmail: {contact_msg.email}\n\nMessage:\n{contact_msg.message}",
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[settings.CONTACT_EMAIL],
                    fail_silently=True,
                )
            except Exception:
                pass
            messages.success(request, "Thanks for reaching out! I'll get back to you soon.")
            return redirect('contact')
    else:
        form = ContactForm()
    return render(request, 'portfolio/contact.html', {'form': form})


def resume_download(request):
    """Serve resume PDF for download."""
    resume_path = os.path.join(settings.MEDIA_ROOT, 'resume', 'Balakrishna_Bala_Resume.pdf')
    if os.path.exists(resume_path):
        return FileResponse(open(resume_path, 'rb'), as_attachment=True,
                            filename='Balakrishna_Bala_Resume.pdf')
    # If no resume uploaded, redirect back with message
    messages.info(request, "Resume will be available for download soon.")
    return redirect('home')
