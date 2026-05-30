# Age Calculator App Specification

## Project Overview
- **Project Name**: Age Calculator
- **Type**: Interactive web form
- **Core Functionality**: Calculate and display age in years, months, and days from a birthdate
- **Target Users**: Anyone wanting to calculate their exact age

## UI/UX Specification

### Layout Structure
- **Container**: Centered card with form on left, results on right (desktop)
- **Mobile**: Stacked layout - form on top, results below
- **Responsive breakpoint**: 768px

### Visual Design

#### Color Palette
- **Background**: `##f0f0f0` - Light gray (page)
- **Card Background**: `#ffffff` (white)
- **Primary**: `#854dff` (Purple)
- **Primary Hover**: `#7a3fe8`
- **Accent**: `#854dff` (Purple gradient end)
- **Text Primary**: `#151515` (Near black)
- **Text Secondary**: `#716f6b` (Gray)
- **Text Muted**: `##dbdbdb` (Light gray for labels)
- **Error**: `#ff3939` (Red)
- **Border**: `##dbdbdb`
- **Border Focus**: `#854dff`

#### Typography
- **Font Family**: "Poppins", sans-serif
- **Heading Large**: 32px, 700 weight
- **Heading Result**: 56px, 800 weight
- **Body**: 14px, 500 weight
- **Label**: 14px, 700 weight, uppercase, letter-spacing 1px

#### Spacing
- **Card Padding**: 48px (desktop), 24px (mobile)
- **Input Gap**: 16px
- **Result Item Gap**: 24px

#### Visual Effects
- **Card Shadow**: `0 10px 40px rgba(0,0,0,0.1)`
- **Input Focus**: Purple border with subtle glow
- **Button Hover**: Scale 1.02, darker purple
- **Number Animation**: Count up effect (bonus)

### Components

#### 1. Input Fields (Day, Month, Year)
- Label above each input
- Three separate inputs in a row
- Number inputs with min/max validation
- Focus state with purple border
- Error state with red border and message

#### 2. Submit Button
- Full width on mobile, auto on desktop
- Purple gradient background
- Arrow icon
- Hover: scale and darker
- Active: scale down slightly

#### 3. Result Display
- Three boxes: Years, Months, Days
- Large number on top
- Label below
- Purple accent on numbers
- Hidden initially, shown after valid submission

#### 4. Error Messages
- Red text below input
- Shows for: empty fields, invalid range, future date, invalid date

## Functionality Specification

### Core Features
1. **Form Submission**: Calculate age on button click
2. **Validation**:
   - All fields required
   - Day: 1-31
   - Month: 1-12
   - Year: not in future
   - Valid date check (e.g., not 31/04/1991)
3. **Age Calculation**:
   - Years, months, days since birth
   - Accurate to the day
4. **Result Display**: Show calculated age in three boxes

### User Interactions
- Fill in day, month, year
- Click calculate button
- See validation errors OR see calculated age
- Hover/focus states on all inputs and button

### Bonus
- Animated number count-up effect when results appear

## Acceptance Criteria
- [x] Form with three inputs (day, month, year)
- [x] Calculate button
- [x] Validation for empty fields
- [x] Validation for day (1-31)
- [x] Validation for month (1-12)
- [x] Validation for future date
- [x] Validation for invalid dates (e.g., 31/04)
- [x] Result shows years, months, days
- [x] Responsive layout
- [x] Hover and focus states
- [x] Animated numbers on result (bonus)