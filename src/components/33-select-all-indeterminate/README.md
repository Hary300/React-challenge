# Challenge 33: Select All with Indeterminate State

## Objective

Build a product selection component with a Select All checkbox that supports three states:

- Unchecked
- Indeterminate
- Checked

## Requirements

- Display all products.
- Provide an individual checkbox for each product.
- Provide a Select All checkbox.
- Start with all products unselected.
- Set Select All to checked when every product is selected.
- Set Select All to indeterminate when only some products are selected.
- Set Select All to unchecked when no products are selected.
- Allow Select All to select or deselect all products.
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

Use `.map()` to render every product.

Each product should have its own checkbox.

### Step 3: Create the Select All Checkbox

Create a checkbox with the accessible label:

`Select All`

### Step 4: Manage Selected Products

Use `useState` to store the IDs of selected products.

Initialize the state with an empty array.

### Step 5: Determine the Selection State

Calculate two boolean values:

- `allSelected`: Whether all products are selected.
- `someSelected`: Whether at least one product is selected, but not all products are selected.

Use these values to determine the Select All checkbox state.

### Step 6: Implement the Indeterminate State

The indeterminate state is a DOM property of a checkbox.

It is not a normal HTML attribute like `checked`.

Use a React ref to access the checkbox element and set its `indeterminate` property.

Remember to update this property whenever the selection state changes.

### Step 7: Implement Individual Selection

When a product is selected, add its ID to the selected IDs array.

When deselected, remove its ID.

### Step 8: Implement Select All

When Select All is clicked:

- If all products are selected, clear the selection.
- Otherwise, select every product.

This means clicking Select All from the indeterminate state should select all products.

### Step 9: Display Selected Products

Use `.filter()` and `.includes()` to find the selected products.

Display their names and the total selected count.

### Step 10: Handle Empty Products

If the products array is empty, display:

`No products available.`

Do not render the Select All checkbox in this state.

### Step 11: Run the Tests

Enable skipped tests one by one.

Make sure every test passes before completing the challenge.

## Important Concepts

- `useState`
- `useRef`
- `useEffect`
- DOM properties
- Checkbox indeterminate state
- Array `.map()`
- Array `.filter()`
- Array `.includes()`
- Derived state
- Immutable state updates
