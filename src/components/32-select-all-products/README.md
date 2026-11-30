# Challenge 32: Select All Products

## Objective

Build a product selection component that allows users to select or deselect all products with a single checkbox.

## Requirements

- Display all products.
- Provide a checkbox for each product.
- Provide a Select All checkbox.
- Start with all products unselected.
- Select all products when Select All is checked.
- Deselect all products when Select All is unchecked.
- Allow individual product selection.
- Automatically update Select All based on individual selections.
- Display the selected product count.
- Display the names of selected products.
- Handle empty product arrays.

## Step-by-Step Instructions

### Step 1: Understand the Props

The component receives an array of products.

Each product contains:

- `id`: Unique product identifier.
- `name`: Product name.
- `price`: Product price.

### Step 2: Display the Products

Use `.map()` to render each product.

Display its name, price, and checkbox.

### Step 3: Create the Select All Checkbox

Add a checkbox with the accessible label:

`Select All`

### Step 4: Manage Selected Products

Use `useState` to store the IDs of selected products.

Initialize the state with an empty array.

### Step 5: Implement Individual Selection

When a product checkbox is checked, add its ID to the selected IDs array.

When unchecked, remove its ID.

### Step 6: Implement Select All

When Select All is checked, store all product IDs in the selected IDs array.

When unchecked, reset the selected IDs array to an empty array.

### Step 7: Determine Whether All Products Are Selected

Compare the number of selected product IDs with the total number of products.

Use this information to determine the checked state of Select All.

### Step 8: Display the Selected Count

Display the length of the selected IDs array.

### Step 9: Display Selected Products

Use `.filter()` and `.includes()` to find the selected products.

Display their names.

### Step 10: Handle Empty Products

If the products array is empty, display:

`No products available.`

Do not display the Select All checkbox in this state.

### Step 11: Run the Tests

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
- Derived state
- Immutable state updates
