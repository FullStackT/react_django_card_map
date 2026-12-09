from django.db import models
from django.core.validators import RegexValidator

class Bill(models.Model):
    company = models.CharField(max_length=50)
    subscriber = models.CharField(max_length=50)
    card = models.ForeignKey(to="Card", on_delete=models.SET_NULL, null=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["company", "subscriber"], name="unique_company_subscriber")
        ]

    def __str__(self):
        return f"{self.company} ({self.subscriber})"

class Book(models.Model):
    title = models.CharField(max_length=50)
    release_year = models.IntegerField()

    def __str__(self):
        return str(self.title)

class Card(models.Model):
    last_four = models.CharField(
        max_length=4,
        validators=[
            RegexValidator(
                regex=r'^\d{4}$',
                message='Must be exactly 4 digits.'
            )
        ]
    )
    owner = models.CharField(max_length=50)
    color = models.CharField(
        max_length=7,
        default="#1e3a5f",
        validators=[
            RegexValidator(
                regex=r'^#[0-9a-fA-F]{6}$',
                message='Must be a hex color like #1e3a5f.'
            )
        ]
    )

    def __str__(self):
        return f"{self.owner} (*{self.last_four})"
