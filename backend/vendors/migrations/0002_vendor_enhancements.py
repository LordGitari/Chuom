# Generated migration for vendor enhancements

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('vendors', '0001_initial'),
    ]

    operations = [
        migrations.AddField(
            model_name='vendor',
            name='is_open',
            field=models.BooleanField(default=True),
        ),
        migrations.AddField(
            model_name='vendor',
            name='dietary_options',
            field=models.CharField(max_length=255, blank=True, help_text='Comma-separated: vegetarian,vegan,halal,gluten-free'),
        ),
        migrations.AddField(
            model_name='vendor',
            name='opening_time',
            field=models.TimeField(null=True, blank=True),
        ),
        migrations.AddField(
            model_name='vendor',
            name='closing_time',
            field=models.TimeField(null=True, blank=True),
        ),
    ]
