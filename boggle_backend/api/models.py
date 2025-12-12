from django.db import models

from django.db import models

class Games(models.Model):
    name = models.CharField(max_length=25)
    size = models.IntegerField()
    grid = models.TextField()       # Store serialized 2D grid
    foundwords = models.TextField() # Store serialized list of words

    def __str__(self):
        return f'Name: {self.name} Size: {self.size} Grid: {self.grid}'

# Create your models here.
