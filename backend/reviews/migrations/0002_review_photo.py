# Generated migration for photo reviews

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('reviews', '0001_initial'),
    ]

    operations = [
        migrations.AddField(
            model_name='review',
            name='photo',
            field=models.ImageField(upload_to='review_photos/', null=True, blank=True),
        ),
        migrations.AddField(
            model_name='review',
            name='service_rating',
            field=models.IntegerField(choices=[(i, i) for i in range(1, 6)], default=5),
        ),
    ]
