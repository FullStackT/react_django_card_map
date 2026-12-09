from rest_framework import serializers
from rest_framework.validators import UniqueTogetherValidator
from .models import Bill, Book, Card

class BillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bill
        fields = '__all__'
        validators = [
            UniqueTogetherValidator(
                queryset=Bill.objects.all(),
                fields=["company", "subscriber"],
                message="A bill with this company and subscriber already exists.",
            )
        ]

class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = '__all__'

class CardSerializer(serializers.ModelSerializer):
    class Meta:
        model = Card
        fields = '__all__'