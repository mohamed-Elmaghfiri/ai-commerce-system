from django.db import models
from django.db.models import Avg

class Category(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    image = models.ImageField(upload_to='categories/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name_plural = 'Categories'


class Product(models.Model):
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='products')
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    discount_price = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    stock = models.PositiveIntegerField(default=0)
    image = models.ImageField(upload_to='products/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    image_embedding = models.JSONField(null=True, blank=True)
    text_embedding = models.JSONField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
    
    def average_rating(self):
        avg = self.reviews.aggregate(Avg('rating'))['rating__avg']
        return round(avg, 1) if avg is not None else None

    def sentiment_summary(self):
        reviews = self.reviews.exclude(sentiment=None)
        total = reviews.count()
        if total == 0:
            return None

        positive = reviews.filter(sentiment='positive').count()
        negative = reviews.filter(sentiment='negative').count()
        neutral  = reviews.filter(sentiment='neutral').count()

        return {
            'positive': positive,
            'negative': negative,
            'neutral':  neutral,
            'positive_pct': round(positive / total * 100),
            'negative_pct': round(negative / total * 100),
            'neutral_pct':  round(neutral  / total * 100),
            'total': total,
        }


class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='products/')
    is_main = models.BooleanField(default=False)

    def __str__(self):
        return f"Image of {self.product.name}"