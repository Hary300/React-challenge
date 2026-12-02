# Challenge 32: Select All Products

## Objective

Build the product selection component from scratch in the following order:

1. Store the IDs of selected products.
2. Make the product checkboxes controlled.
3. Add or remove a single selection.
4. Determine whether every product is selected.
5. Connect the `Select All` checkbox.
6. Calculate and display the selected count.
7. Display the names of selected products.
8. Handle an empty product list.
9. Add `indeterminate` for a partial selection.

This README intentionally provides suggested variable names, function names, and initial values. You still need to write the logic yourself.

---

## Step 1: Set up selection state

### Instructions

Inside `SelectAllProducts`, add state:

- State name: `selectedIds`
- Setter name: `setSelectedIds`
- Initial value: `new Set<string>()`
- State type: `Set<string>`

Because the state stores product IDs, use the unique `id` rather than a name or a `Product` object.

Example initial state structure:

```text
selectedIds = new Set()
```

If Keyboard is selected:

```text
selectedIds = new Set(['1'])
```

If Keyboard and Monitor are selected:

```text
selectedIds = new Set(['1', '3'])
```

### Reason

`selectedIds` separates:

- Product data received from props.
- Selection status owned by the user.

If a product name or price is updated, the selection still follows the product ID.

IDs also become the payload sent to an API when performing bulk actions in a real application.

### Verification

- Initially, the state contains no IDs.
- No products are selected.
- Every product checkbox is unchecked.
- There is no separate state for storing names or counts.

---

## Step 2: Create the condition for one product checkbox

### Instructions

For each product checkbox, calculate the controlled value:

- Condition variable: `isSelected`
- Value: `true` if `selectedIds.has(product.id)`.
- Value: `false` if `selectedIds` does not contain `product.id`.

During rendering, each checkbox must use that variable as its `checked` value.

### Example thought process

For this product:

```text
product.id = '1'
selectedIds = new Set(['1', '3'])
isSelected = true
```

For this product:

```text
product.id = '2'
selectedIds = new Set(['1', '3'])
isSelected = false
```

### Reason

The checkbox must display status based on React state, not based on visual changes made by the browser.

With a controlled checkbox:

- State becomes the single source of truth.
- Individual selection and Select All can use the same state.
- The rendered result can be predicted after state updates.

### Verification

Enable the test:

- `starts with all checkboxes unchecked`

At this stage, every checkbox should have `checked=false`.

---

## Step 3: Create the function that adds or removes one selection

### Instructions

Create a function:

- Function name: `toggleProduct`
- Parameter: `id`
- Parameter type: `string`
- Result: create a new `selectedIds` state

Call this function from the product checkbox's `onChange`.

Logic to implement:

1. Receive the product `id`.
2. Check whether `id` is already in `selectedIds`.
3. If it is not, add the ID to state.
4. If it is, remove the ID from state.
5. Use the previous state to produce the new state.

### State before toggling

```text
selectedIds = new Set()
toggleProduct('1')
selectedIds = new Set(['1'])
```

```text
selectedIds = new Set(['1'])
toggleProduct('1')
selectedIds = new Set()
```

```text
selectedIds = new Set(['1', '3'])
toggleProduct('2')
selectedIds = new Set(['1', '2', '3'])
```

```text
selectedIds = new Set(['1', '2', '3'])
toggleProduct('2')
selectedIds = new Set(['1', '3'])
```

### Reason for using a functional update

Use a setter based on the previous state so it does not depend on an old snapshot.

Concept:

```text
old state -> copy the old Set -> modify the copy -> set the new state
```

The old Set must not be mutated directly.

### Verification

Enable the test:

- `allows selecting an individual product`

Then verify manually:

- Clicking Keyboard makes Keyboard checked.
- Clicking Keyboard again makes Keyboard unchecked.
- Clicking two products makes both checkboxes checked.

Do not proceed to Select All until this individual-selection flow is stable.

---

## Step 4: Determine whether all products are selected

### Instructions

On every render, create two derived variables:

1. `visibleIds`
2. `allSelected`

### Create `visibleIds`

- Variable name: `visibleIds`
- Initial value on each render: every `id` from `products`
- Data source: the `products` prop

Use `map()` to produce an array of IDs.

Example:

```text
visibleIds = ['1', '2', '3']
```

### Create `allSelected`

- Variable name: `allSelected`
- Result type: `boolean`
- Value: `true` if every ID in `visibleIds` exists in `selectedIds`
- Value: `false` if at least one ID is missing from `selectedIds`

Add a check that `visibleIds` is not empty. If the products array is empty, `allSelected` must not become `true`.

### Example flow

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1'])
allSelected = false
```

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1', '2'])
allSelected = false
```

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1', '2', '3'])
allSelected = true
```

```text
visibleIds = []
selectedIds = new Set()
allSelected = false
```

### Reason

`allSelected` is a derived value, not state.

Do not create state like:

```text
const [isAllSelected, setIsAllSelected] = useState(false)
```

because that value may become out of sync when an individual checkbox changes.

On every render, recalculate:

```text
latest selection status -> latest allSelected value
```

### Verification

Enable the tests:

- `automatically checks Select All when every product is selected individually`
- `automatically unchecks Select All when one product is deselected`

Do not store this result in separate state.

---

## Step 5: Create the Select All function

### Instructions

Create a function:

- Function name: `toggleAllVisible`
- Parameter: none
- Reads: `visibleIds`
- Reads: `allSelected`
- Updates: `setSelectedIds`

Use the `Select All` checkbox's `onChange` to call this function.

### First condition: `allSelected === true`

If all products are already selected:

1. Read the previous selection state.
2. Create a copy of the previous selection `Set`.
3. Remove every ID contained in `visibleIds`.
4. Save the new `Set` copy with `setSelectedIds`.

Example:

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1', '2', '3'])
result = new Set()
```

### Second condition: `allSelected === false`

If not all products are selected:

1. Read the previous selection state.
2. Create a copy of the previous selection `Set`.
3. Add each ID from `visibleIds` if it is not already present.
4. Save the new `Set` copy with `setSelectedIds`.
5. Do not remove selections for IDs outside the visible list.

Example:

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1'])
result = new Set(['1', '2', '3'])
```

Example for pagination:

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['10', '11'])
result = new Set(['10', '11', '1', '2', '3'])
```

The example IDs `10` and `11` show that Select All changes only the currently visible data.

### Reason

The handler must account for both possible transitions:

- Checked to unchecked.
- Unchecked or partially selected to checked.

Changing the selection state to `new Set()` on every click is not sufficient for applications with pagination or filters.

### Verification

Enable the tests:

- `selects all products when Select All is checked`
- `deselects all products when Select All is unchecked`

The required sequence is:

```text
first Select All click -> every product checkbox is checked
second Select All click -> every product checkbox is unchecked
```

---

## Step 6: Make the Select All checkbox controlled

### Instructions

Add two important props to the `Select All` checkbox:

- `checked={allSelected}`
- `onChange={toggleAllVisible}`

The `allSelected` variable comes from the calculation in Step 4.

Add `id='select-all'` and connect it to the label:

- `label htmlFor='select-all'`
- Label text: `Select All`

### Synchronization sequence

```text
click a product
-> toggleProduct updates selectedIds
-> component re-renders
-> visibleIds is recalculated
-> allSelected is recalculated
-> Select All is updated
-> the individual checkbox is updated
-> the count and names are updated
```

### Verification

Verify that the Select All checkbox:

- `false` when no products are selected.
- `false` when only a partial selection exists.
- `true` when every product is selected.
- Can be unchecked when currently checked.

---

## Step 7: Calculate `someSelected`

### Instructions

Create a derived variable:

- Name: `someSelected`
- Type: `boolean`
- Value: `true` if at least one visible product is selected and not all products are selected
- Value: `false` for all other conditions

Construct this formula:

```text
at least one visible ID exists in selectedIds
&&
allSelected === false
```

Example:

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set()
someSelected = false
```

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1'])
someSelected = true
```

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1', '2', '3'])
someSelected = false
```

### Reason

`someSelected` is used for the native indeterminate state.

Do not store this condition in separate state, because it can be calculated from `selectedIds` and `visibleIds`.

---

## Step 8: Add a ref for indeterminate

### Instructions

Create a ref variable:

- Name: `selectAllRef`
- Target element: the `Select All` checkbox
- Used for: the DOM `indeterminate` property

On the `Select All` checkbox:

- Attach the ref to the checkbox.
- Synchronize `selectAllRef.current.indeterminate` with `someSelected`.

Because `indeterminate` is a DOM property, synchronization must happen after rendering.

### Logic sequence

1. Calculate `someSelected`.
2. Read the checkbox element through the ref.
3. Set the `indeterminate` property.
4. Run the synchronization whenever `someSelected` changes.

Final values:

```text
0 selections: indeterminate = false
1 or 2 selections: indeterminate = true
3 selections: indeterminate = false
```

### Reason

React cannot rely on a regular HTML prop to control the browser's indeterminate state.

`indeterminate` is a native visual state that must be set directly on the DOM element.

### Verification

Add this test:

```text
it('sets Select All to indeterminate when only some products are selected')
```

Test sequence:

1. Click the Keyboard checkbox.
2. Retrieve the `Select All` checkbox.
3. Verify `checked === false`.
4. Verify `indeterminate === true`.

Add a second test to verify indeterminate:

- Becomes `false` after every product is selected.
- Becomes `false` after every selection is canceled.

---

## Step 9: Calculate the selected count

### Instructions

Create a variable:

- Name: `selectedProducts`
- Value: the list of products whose `id` exists in `selectedIds`

Then create a variable:

- Name: `selectedCount`
- Value: `selectedProducts.length`

Render `selectedCount` in an element with:

```text
data-testid='selected-count'
```

### Example result

```text
selectedIds = new Set()
selectedCount = 0
```

```text
selectedIds = new Set(['1'])
selectedCount = 1
```

```text
selectedIds = new Set(['1', '3'])
selectedCount = 2
```

### Why the count should not be stored as state

The selected count must always come from the actual selection.

If you store the count in separate state, every handler must update two states:

- `selectedIds`
- `selectedCount`

This increases the risk of the count and checkboxes becoming out of sync.

### Verification

Enable the tests:

- `displays zero as the selected count initially`
- `updates the selected count when a product is selected`

Verify that the count test includes only products that actually exist in props.

---

## Step 10: Display the names of selected products

### Instructions

Use the `selectedProducts` variable from Step 9.

Render a container with:

```text
data-testid='selected-products'
```

Inside the container:

- Use `.map()`.
- Render `product.name`.
- Use `product.id` as the `key`.

Example selection:

```text
selectedIds = new Set(['1', '3'])
```

Rendered result:

```text
Keyboard
Monitor
```

Mouse must not appear.

### Reason

State stores IDs so that:

- Names are not duplicated.
- Name data always comes from the latest props.
- The count and names share the same selection source.

Do not store `selectedNames` in separate state.

### Verification

Enable the test:

- `displays the names of selected products`

The test must verify that:

- Keyboard appears.
- Monitor appears.
- Mouse does not appear.

---

## Step 11: Handle the empty state

### Instructions

If `products.length === 0`, render:

```text
No products available.
```

In this state:

- Do not render a product list.
- Do not render the `Select All` checkbox.
- Do not set `allSelected=true`.
- Do not display a misleading selected count.

Recommended render sequence:

1. Check `products.length`.
2. If it is zero, render the empty state and stop normal UI rendering.
3. If it is not zero, render the checkbox and product list.

### Reason

If the array is empty but the component still evaluates:

```text
every(...) === true
```

the checkbox could appear checked even though there are no items.

`allSelected` must check the array length so the empty state is not interpreted as every product being selected.

### Verification

Enable the tests:

- `displays an empty message when there are no products`
- `does not display the Select All checkbox when there are no products`

---

## Step 12: Enable the tests one at a time

Do not remove every `it.skip` at once.

Recommended order:

### Group 1: Basic rendering

Enable:

- `renders the Select All checkbox`
- `renders a checkbox for each product`

### Group 2: Initial state

Enable:

- `starts with all checkboxes unchecked`
- `displays zero as the selected count initially`

### Group 3: Individual selection

Enable:

- `allows selecting an individual product`
- `updates the selected count when a product is selected`
- `displays the names of selected products`

### Group 4: Select All

Enable:

- `selects all products when Select All is checked`
- `deselects all products when Select All is unchecked`

### Group 5: Synchronization

Enable:

- `automatically checks Select All when every product is selected individually`
- `automatically unchecks Select All when one product is deselected`

### Group 6: Empty state

Enable:

- `displays an empty message when there are no products`
- `does not display the Select All checkbox when there are no products`

### Group 7: Indeterminate

Add new tests for:

- Partial selection.
- All products selected.
- Every selection canceled.

---

## Step 13: Use `Set` operations

Use the following operations to update selection state:

- Check with `.has()`.
- Add with `.add()`.
- Remove with `.delete()`.
- Copy the old Set with `new Set(prev)`.
- Do not mutate `prev` directly.

Use `Set` because ID lookup does not depend on position and duplicate IDs are automatically avoided.

---

## How to run the tests

From the project root:

```bash
npm.cmd run test:run -- src/components/32-select-all-products/SelectAllProducts.test.tsx
```

If a test fails:

1. Record the name of the failing test.
2. Record the action performed by the test.
3. Record the state value before the action.
4. Record the state value after the action.
5. Identify which state or derived value is out of sync.
6. Fix one handler or one derived variable.
7. Run the test again.

---

## Completion checklist

- [ ] `selectedIds` exists and starts with `new Set<string>()`.
- [ ] `toggleProduct(id)` adds or removes an ID.
- [ ] Product checkboxes use the `checked` value from state.
- [ ] `visibleIds` is built from props.
- [ ] `allSelected` is calculated, not stored as state.
- [ ] `toggleAllVisible` updates every visible ID.
- [ ] The `Select All` checkbox uses `checked={allSelected}`.
- [ ] `someSelected` is calculated from the current selection.
- [ ] The `Select All` checkbox has a ref for indeterminate.
- [ ] `selectedProducts` is calculated from props and state.
- [ ] `selectedCount` comes from `selectedProducts.length`.
- [ ] Selected product names come from `selectedProducts`.
- [ ] The empty state does not display the checkbox.
- [ ] Every basic test passes.

## Concepts covered

- `useState`.
- Controlled checkbox.
- Functional state update.
- Immutable `Set` update.
- Derived state.
- `map`, `filter`, `Set.has`, `Set.add`, `Set.delete`, and `some`.
- DOM ref.
- Native indeterminate checkbox.
- Conditional rendering.
- Accessible label.
