from django.db import migrations


def create_products(apps, schema_editor):
    Produto = apps.get_model('produtos', 'Produto')
    sample_products = [
        {
            'name': 'Pneu Michelin Primacy 4 195/55 R16',
            'slug': 'pneu-michelin-primacy-4-195-55-r16',
            'description': 'Pneu de alta performance com excelente aderência em piso seco e molhado.',
            'price': '459.90',
            'category': 'Pneus',
            'image_url': 'https://images.unsplash.com/photo-1753325365298-497e6058142b?auto=format&fit=crop&w=800&q=80',
            'in_stock': True,
            'stock_quantity': 32,
            'featured': True,
        },
        {
            'name': 'Bucha Estabilizadora Dianteira',
            'slug': 'bucha-estabilizadora-dianteira',
            'description': 'Bucha de alta resistência para melhor estabilidade e conforto na direção.',
            'price': '89.90',
            'category': 'Peças',
            'image_url': 'https://images.unsplash.com/photo-1583773192617-ff7374bc5844?auto=format&fit=crop&w=800&q=80',
            'in_stock': True,
            'stock_quantity': 75,
            'featured': True,
        },
        {
            'name': 'Kit Bucha de Suspensão Completo',
            'slug': 'kit-bucha-suspensao-completo',
            'description': 'Kit completo de buchas para substituição rápida e segura da suspensão.',
            'price': '249.90',
            'category': 'Suspensão',
            'image_url': 'https://images.unsplash.com/photo-1760836395763-25ea44ae8145?auto=format&fit=crop&w=800&q=80',
            'in_stock': True,
            'stock_quantity': 18,
            'featured': False,
        },
        {
            'name': 'Pneu Goodyear EfficientGrip 185/60 R15',
            'slug': 'pneu-goodyear-efficientgrip-185-60-r15',
            'description': 'Pneu econômico com ótima durabilidade e conforto para o dia a dia.',
            'price': '389.90',
            'category': 'Pneus',
            'image_url': 'https://images.unsplash.com/photo-1655553712434-657a5bf60585?auto=format&fit=crop&w=800&q=80',
            'in_stock': True,
            'stock_quantity': 24,
            'featured': True,
        },
    ]

    for product_data in sample_products:
        Produto.objects.update_or_create(slug=product_data['slug'], defaults=product_data)


def remove_products(apps, schema_editor):
    Produto = apps.get_model('produtos', 'Produto')
    Produto.objects.filter(slug__in=[
        'pneu-michelin-primacy-4-195-55-r16',
        'bucha-estabilizadora-dianteira',
        'kit-bucha-suspensao-completo',
        'pneu-goodyear-efficientgrip-185-60-r15',
    ]).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('produtos', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(create_products, remove_products),
    ]
