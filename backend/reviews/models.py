from django.db import models
from django.contrib.auth.models import User
from vendors.models import Vendor

class Review(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    vendor = models.ForeignKey(Vendor, on_delete=models.CASCADE)
    rating = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    comment = models.TextField()
    food_quality = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    hygiene_rating = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    service_rating = models.IntegerField(choices=[(i, i) for i in range(1, 6)], default=5)
    photo = models.ImageField(upload_to='review_photos/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.vendor.business_name}"