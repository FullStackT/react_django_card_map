from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("api", "0002_card_bill"),
    ]

    operations = [
        migrations.AddField(
            model_name="bill",
            name="subscriber",
            # "Unknown" fills existing rows only; preserve_default=False means the
            # field has no default afterward, so new bills must supply a subscriber.
            field=models.CharField(default="Unknown", max_length=50),
            preserve_default=False,
        ),
        migrations.AddConstraint(
            model_name="bill",
            constraint=models.UniqueConstraint(
                fields=("company", "subscriber"), name="unique_company_subscriber"
            ),
        ),
    ]
