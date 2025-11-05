from django.db import models

# Create your models here.
class Services(models.Model):
    #titulli i sherbimit
    name_services = models.CharField(max_length=100, null=True, blank=True)
    #pershkrimi i sherbimit
    decscription_services = models.TextField(max_length=300,null=True, blank=True)
    #cmimi
    price_services = models.DecimalField(max_digits=4,decimal_places=1,null=True, blank=True,)
    #199.9
    #imazhin e sherbimit
    image_services = models.ImageField(upload_to="info/")