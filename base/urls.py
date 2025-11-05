from django.urls import path
from . import views

urlpatterns=[
    path("",views.home, name="homePage"),
    path("about.html/",views.about, name="aboutPage"),
    path("contact.html/",views.contact, name="contactPage"),
    path("services.html/",views.services, name="servicesPage"),
    path("login.html/",views.login, name="loginPage"),
    path("register.html/",views.register, name="registerPage")
]