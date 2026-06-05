from django.core.management.base import BaseCommand
from products.models import Product
from products.services.smart_search_service import SmartSearchService


class Command(BaseCommand):

    def handle(self, *args, **kwargs):

        service = SmartSearchService()

        for product in Product.objects.all():

            text = f"""
{product.name}
{product.category.name}
{product.description}
{product.brand}
"""

            product.text_embedding = service.generate_embedding(text)
            product.save()

        self.stdout.write("Embeddings generated.")