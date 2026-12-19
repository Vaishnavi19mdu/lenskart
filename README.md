# Lenskart — Reverse Engineering and Innovation

## Project Overview

This project is a functional reconstruction of the Lenskart eyewear e-commerce platform, with two innovative features designed to improve the online eyewear shopping experience.

Our objective is to recreate the core functionality and visual experience of Lenskart while introducing measurement-based frame recommendations and transparent lens customization.

The project focuses on two major aspects:

- **Reverse Engineering:** Reconstructing the existing shopping experience and core e-commerce functionality.
- **Product Innovation:** Introducing FrameFit and LensLab to improve customer decision-making.

---

## Features

### Core E-commerce Features

- Responsive homepage
- Product catalogue
- Product search
- Product filtering and sorting
- Product details page
- Frame colour and variant selection
- Shopping cart
- Wishlist
- Quantity management
- Login and signup interfaces
- User profile interface
- Persistent cart and wishlist using LocalStorage

### Innovative Features

#### 1. FrameFit — Intelligent Frame Compatibility

FrameFit is a measurement-based frame recommendation system that helps customers find frames matching their preferred dimensions.

Users can enter:

- Lens Width
- Bridge Width
- Temple Length

The system compares these measurements with the available product catalogue and generates a compatibility score.

**Key Features:**

- Measurement-based recommendations
- Weighted compatibility scoring
- Ranked frame suggestions
- Measurement difference analysis
- Personalized frame selection

#### 2. LensLab — Interactive Lens Customization

LensLab allows customers to customize their lenses and understand the estimated cost of each selected option.

**Key Features:**

- Lens type selection
- Lens coating selection
- Optional add-ons
- Dynamic price calculation
- Itemized price breakdown
- Transparent customization costs

---

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | Styling and responsive design |
| JavaScript | Application logic |
| React.js | Interactive user interface |
| JSON | Product catalogue |
| React Context API | Centralized state management |
| LocalStorage | Persistent cart and wishlist |

---

## Project Modules

### Module 1 — Website Structure and Visual Reconstruction

- Homepage reconstruction
- Navigation menus
- Promotional banners
- Product listing pages
- Product cards
- Product details pages
- Responsive layouts

### Module 2 — Core E-commerce Functionality

- Product discovery
- Search functionality
- Filtering and sorting
- Product customization
- Cart management
- Wishlist management
- User account interfaces

### Module 3 — Data and State Management

- Structured product dataset
- Reusable React components
- Centralized application state
- LocalStorage integration
- Persistent user selections

### Module 4 — FrameFit

- User measurement input
- Frame dimension comparison
- Compatibility score calculation
- Ranked recommendations

### Module 5 — LensLab

- Lens customization
- Coating selection
- Add-on selection
- Dynamic pricing
- Itemized cost breakdown

---

## Application Workflow

The application follows this shopping journey:

```mermaid
flowchart TD
    A([User]) --> B[Homepage]
    B --> C[Product Discovery]
    C --> D[Search / Filter / Sort]
    D --> E{Use FrameFit?}
    E -->|Yes| F[Enter Frame Measurements]
    F --> G[Compatibility Calculation]
    G --> H[Ranked Frame Recommendations]
    E -->|No| I[Browse Available Frames]
    H --> J[Product Details]
    I --> J
    J --> K[LensLab Customization]
    K --> L[Dynamic Price Calculation]
    L --> M[Shopping Cart]
    M --> N[Demo Checkout]
```

---

## FrameFit Algorithm

FrameFit compares the user's preferred frame measurements with the dimensions of available frames.

### Input Measurements

- Lens Width
- Bridge Width
- Temple Length

### Weighted Scoring Formula

The system assigns different weights to each measurement:

- Lens Width: 40%
- Bridge Width: 35%
- Temple Length: 25%

```text
D = 0.40 × Lens Width Difference
  + 0.35 × Bridge Width Difference
  + 0.25 × Temple Length Difference

Compatibility Score = max(0, 100 - 10 × D)
```

### Example

| Measurement | User Input | Frame A | Frame B |
|---|---:|---:|---:|
| Lens Width | 52 mm | 52 mm | 53 mm |
| Bridge Width | 18 mm | 18 mm | 18 mm |
| Temple Length | 140 mm | 140 mm | 142 mm |

Frame A is an exact dimensional match, while Frame B has small dimensional differences.

Frames are ranked according to their compatibility scores.

**Note:** The compatibility score represents approximate dimensional similarity, not guaranteed physical fit.

---

## LensLab Pricing Logic

LensLab calculates the estimated total price based on the customer's selected lens configuration.

### Pricing Formula

```text
Total Price = Frame Price
            + Lens Price
            + Coating Price
            + Add-on Price
```

### Example Price Breakdown

| Component | Price |
|---|---:|
| Frame | ₹1,499 |
| Blue-light Lens | ₹500 |
| Anti-reflective Coating | ₹300 |
| Scratch-resistant Coating | ₹200 |
| **Total** | **₹2,499** |

The total price updates dynamically whenever the user changes a customization option.

All prices are illustrative and intended for demonstration.

---

## System Architecture

The following architecture illustrates how the different modules interact within the application.

```mermaid
flowchart TD
    A([User]) --> B[React Frontend]

    B --> C[Homepage]
    B --> D[Product Catalogue]
    B --> E[FrameFit]
    B --> F[LensLab]
    B --> G[Cart and Wishlist]

    C --> D

    D --> H[Search, Filter and Sort]
    H --> E

    E --> I[Frame Compatibility Algorithm]
    I --> J[Ranked Frame Recommendations]

    J --> K[Product Details]
    K --> F

    F --> L[Dynamic Price Calculator]
    L --> M[Customized Product]

    M --> G

    N[(Product Dataset - JSON)] --> D
    N --> E
    N --> F

    G --> O[Centralized State Management]
    O --> P[(LocalStorage)]

    P --> Q[Persistent Cart and Wishlist]
```

### Architecture Explanation

1. **User Interface:** React handles user interactions and page rendering.
2. **Product Catalogue:** Displays products and supports search, filtering and sorting.
3. **FrameFit:** Compares user measurements with product dimensions and generates compatibility scores.
4. **LensLab:** Calculates customized lens pricing based on selected options.
5. **Product Dataset:** Stores product information, specifications, dimensions and pricing.
6. **State Management:** Maintains shared cart and wishlist information.
7. **LocalStorage:** Preserves user selections across browser refreshes.

---

## Suggested Folder Structure

```text
lenskart-project/
│
├── public/
│   └── images/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── FilterSidebar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── FrameFit.jsx
│   │   ├── LensLab.jsx
│   │   ├── Cart.jsx
│   │   └── Wishlist.jsx
│   │
│   ├── data/
│   │   └── products.json
│   │
│   ├── context/
│   │   └── ShopContext.jsx
│   │
│   ├── utils/
│   │   ├── frameFit.js
│   │   └── lensPricing.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md
```

---

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone <repository-url>
```

### Step 2: Open the Project Folder

```bash
cd lenskart-project
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

---

## Data and State Management

The application uses a structured product dataset containing:

- Product ID
- Product name
- Price
- Frame shape
- Frame colour
- Frame material
- Product images
- Lens width
- Bridge width
- Temple length
- Available variants

Centralized state management allows different components to access and update shared application data.

LocalStorage preserves cart and wishlist selections even after refreshing the browser.

---

## Team Responsibilities

### Team Member 1 — Frontend Development

- Website design analysis
- Homepage reconstruction
- Navigation development
- Product listing pages
- Product card components
- Responsive design
- Visual consistency

### Team Member 2 — Functionality and Innovation

- Product dataset development
- Search and filtering
- Sorting functionality
- Cart and wishlist management
- FrameFit algorithm
- LensLab pricing logic

### Joint Responsibilities

- Module integration
- Testing and debugging
- Performance improvements
- Documentation
- Final project demonstration

---

## Project Objectives

- Reconstruct the core Lenskart shopping experience.
- Develop a functional eyewear e-commerce prototype.
- Improve frame selection through measurement-based recommendations.
- Provide transparent lens customization and pricing.
- Implement persistent cart and wishlist functionality.
- Deliver a responsive and user-friendly interface.

---

## Future Enhancements

- Virtual eyewear try-on
- Facial measurement integration
- Machine learning-based recommendations
- Cloud database integration
- Real user authentication
- Prescription management
- Payment gateway integration
- Personalized product recommendations
- Order tracking

---

## Project Limitations

- FrameFit provides approximate dimensional compatibility.
- Physical frame fit requires professional assessment.
- LensLab uses illustrative pricing.
- User authentication is limited to prototype interfaces.
- Real payments and prescription processing are not included.
- Product and user selections are stored locally.

---

## Expected Outcome

The final application will demonstrate a complete eyewear shopping journey with functional e-commerce features and two innovative customer-focused modules.

FrameFit improves frame discovery through measurable compatibility, while LensLab improves lens selection through transparent customization and pricing.

---

## Disclaimer

This project is developed for educational and hackathon purposes. It is an independent reconstruction inspired by the Lenskart platform and is not officially affiliated with or endorsed by Lenskart.

---

## Project Vision

**We are not just rebuilding an eyewear e-commerce website.**

**We are making the process of choosing eyewear more informed, measurable and transparent.**