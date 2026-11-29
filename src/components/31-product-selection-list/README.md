# Challenge 31: Product Selection List

## Objective

Build a product selection component that allows users to select multiple products from a list.

## Requirements

- Display all products.
- Provide a checkbox for each product.
- Start with all products unselected.
- Display the number of selected products.
- Display the names of selected products.
- Update the selection count whenever a checkbox changes.
- Display an empty state when no products are available.
- Display a message when no products are selected.

## Step-by-Step Instructions

### Step 1: Understand the Props

The component receives an array of products.

Each product contains:

- `id`: Unique product identifier.
- `name`: Product name.
- `price`: Product price.

### Step 2: Display the Products

Use `.map()` to render each product.

Display its name and price.

### Step 3: Create the Checkboxes

Each product must have its own checkbox.

Use the product ID to identify which product is selected.

### Step 4: Manage Selected Products

Use `useState` to store the IDs of selected products.

The initial state should be an empty array.

### Step 5: Handle Checkbox Changes

When a checkbox is checked, add its product ID to the selected IDs.

When a checkbox is unchecked, remove its product ID.

### Step 6: Calculate the Selected Count

Use the length of the selected IDs array to determine how many products are selected.

### Step 7: Display Selected Products

Use `.filter()` to find products whose IDs exist in the selected IDs array.

Display their names in the selected products section.

### Step 8: Handle No Selection

If no products are selected, display:

`No products selected.`

### Step 9: Handle Empty Products

If the products array is empty, display:

`No products available.`

This condition should take priority over the no-selection message.

### Step 10: Run the Tests

Enable skipped tests one by one.

Make sure every test passes before completing the challenge.

## Important Concepts

- `useState`
- Controlled checkboxes
- Array `.map()`
- Array `.filter()`
- Array `.includes()`
- Array `.length`
- Conditional rendering
- Immutable state updates
