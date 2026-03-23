# Weekly Meal Planner

App to take menu items from users and come up with recipes using openai api. The recipes can be chosen by preference for the week and output grocery list to buy ingredients.

```
    Data Models:

    Users
    \_id
    MenuItems
    \_id
    userId: User
    Title: string
    Tags: string[]
    Media: string[]
    Description: string | null
    Recipe: {
    For 1 serving
    Ingredients: string[],
    Instructions: string[],
    Calories: Number
    }
    createdAt
    updatedAt
    deletedAt

    GroceryList
    \_id
    Dates: Date[] -> 2 dates ( range )
    Preferences:
    extraNotes: string
    onlyFromMyRecipes: boolean
    Groceries: Grocery[] -> { quantity: number, ingredient: string, }
    createdAt
    updatedAt
    deletedAt

    Tags
    \_id
    tagName
    createdAt
    updatedAt
    deletedAt

    Notifications
    Emails
```

### setup[https://dev.to/sazid60/setting-up-a-typescript-express-mongodbmongoose-backend-from-scratch-3273]
