from django.db import models
from django.contrib.auth.models import User





class Client(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    company = models.CharField(max_length=100)
    created_at= models.DateTimeField(auto_now_add=True)
    
    
    
    def __str__(self):
        return self.name
    
    
class Campaign(models.Model):
    Client = models.ForeignKey(Client, on_delete=models.CASCADE,related_name='campaigns')
    title = models.CharField(max_length=100)
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    budget = models.DecimalField(max_digits=10, decimal_places=2)
    cost_spent = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField(blank=True,null=True)
    created_at = models.DateTimeField(auto_now_add=True)



    def __str__(self):
        return self.title




class Creative(models.Model):
    campaign = models.ForeignKey(Client, on_delete=models.CASCADE,related_name='creatives')
    file = models.FileField(upload_to='creatives')
    uploaded_at = models.DateTimeField(auto_now_add=True)



class KPI(models.Model):
    campaign = models.ForeignKey(Campaign, on_delete=models.CASCADE, related_name='kpis')
    impressions = models.IntegerField(default=0)
    clicks = models.IntegerField(default=0)
    conversions = models.IntegerField(default=0)
    cost_spent = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)
