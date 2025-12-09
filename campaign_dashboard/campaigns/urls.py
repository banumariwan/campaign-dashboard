from rest_framework import routers
from django.urls import path, include
from .views import ClientViewSet, CampaignViewSet, CreativeViewSet,KPIViewSet

router = routers.DefaultRouter()
router.register(r'clients', ClientViewSet)
router.register(r'campaigns', CampaignViewSet)
router.register(r'creatives', CreativeViewSet)
router.register(r'kpis', KPIViewSet)


urlpatterns = [
    path('', include(router.urls)),
]
