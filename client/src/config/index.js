
export const registerFormControls = [
  {
    name: 'username',
    label: 'User Name',
    placeholder: 'Enter User Name',
    componentType: 'input',
    type: 'text',
    autoComplete: 'username',
  },
  {
    name: 'email',
    label: 'User Email',
    placeholder: 'Enter your email',
    componentType: 'input',
    type: 'email',
                
  },
  {
    name: 'password',
    label: 'Password',
    placeholder: 'Enter your Password',
    componentType: 'input',
    type: 'password',
         
  },
  {
    name: 'confirmPassword',
    label: 'Confirm Password',
    placeholder: 'Re-enter your Password',
    componentType: 'input',
    type: 'password',
  }
];

export const loginFormControls = [
  {
    name: 'email',
    label: 'User Email',
    placeholder: 'Enter your email',
    componentType: 'input',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    componentType: 'input',
    type: 'password',
    autoComplete: 'current-password',
  },
];


export const addProductFormElements = [
  {
    name: 'title',
    label: 'Product Title',
    placeholder: 'Enter Product Title',
    componentType: 'input',
    type: 'text',
  },
  {
    name: 'description',
    label: 'Product Description',
    placeholder: 'Enter Product Description',
    componentType: 'textarea',
    
  },
  {
    name: 'category',
    label: 'Product Category',
    componentType: 'select',
    options: [
      { id: 'men', label: 'Men' },
      { id: 'women', label: 'Women' },
      { id: 'kids', label: 'Kids' },
      { id: 'accessories', label: 'Accessories' },
      { id: 'footwear', label: 'Footwear' },
    ],
  },
  {
    name: 'brand',
    label: 'Brand',
    componentType: 'select',
    options: [
      { id: 'adidas', label: 'Adidas' },
      { id: 'nike', label: 'Nike' },
      { id: 'puma', label: 'Puma' },
      { id: 'reebok', label: 'Reebok' },
      { id: 'converse', label: 'Converse' },
      { id: 'levis', label: 'Levis' },
      { id: 'vans', label: 'Vans' },
      { id: 'zara', label: 'Zara' },
    ],
  },
  {
    name: 'price',
    label: 'Product Price',
    placeholder: 'Enter Product Price',
    componentType: 'input',
    type: 'number',
  },
  {
    name: 'salePrice',
    label: 'Sale Price',
    placeholder: 'Enter Sale Price',
    componentType: 'input',
    type: 'number',
  },
  {
    name: 'totalStock',
    label: 'Total Stock',
    placeholder: 'Enter Total Stock',
    componentType: 'input',
    type: 'number',
  },
];

export const shoppingViewHeaderMenuItems = [
  { id: 'home', label: 'Home', path: '/shop/home' },
  { id: 'about', label: 'About', path: '/shop/about' },
  {
    id: 'category',
    label: 'Category',
    path: '/shop/category',
    submenu: [
      { id: 'men', label: 'Men', path: '/shop/listing?category=men' },
      { id: 'women', label: 'Women', path: '/shop/listing?category=women' },
      { id: 'kids', label: 'Kids', path: '/shop/listing?category=kids' },
      { id: 'footwear', label: 'Footwear', path: '/shop/listing?category=footwear' },
      { id: 'accessories', label: 'Accessories', path: '/shop/listing?category=accessories' },
      
    ],
  },
    { id: 'contact', label: 'Contact', path: '/shop/contact' },
  {
        id:"search",
        label:"Search",
        path:"/shop/search"
      },

  { id: 'login', label: 'Login', path: '/auth/login' },
  { id: 'signup', label: 'Signup', path: '/auth/register' },
];


export const categoryOptionsMap = {
  men: 'Men',
  women: 'Women',
  kids: 'Kids',
  footwear: 'Footwear',
  accessories: 'Accessories',
};

export const brandOptionsMap = {
  adidas: 'Adidas',
  nike: 'Nike',
  puma: 'Puma',
  denim: 'Denim',
  reebok: 'Reebok',
  converse: 'Converse',
  levis: 'Levis',
  vans: 'Vans',
  zara: 'Zara',
};

export const filterOptions = {
  category: [
    { id: 'men', label: 'Men' },
    { id: 'women', label: 'Women' },
    { id: 'kids', label: 'Kids' },
    { id: 'footwear', label: 'Footwear' },
    { id: 'accessories', label: 'Accessories' },
  ],
  brand: [
    { id: 'adidas', label: 'Adidas' },
    { id: 'nike', label: 'Nike' },
    { id: 'puma', label: 'Puma' },
    { id: 'denim', label: 'Denim' },
    { id: 'reebok', label: 'Reebok' },
    { id: 'converse', label: 'Converse' },
    { id: 'levis', label: 'Levis' },
    { id: 'vans', label: 'Vans' },
    { id: 'zara', label: 'Zara' },
  ],
};

export const sortOptions = [
  { id: 'price-lowtohigh', label: 'Price: Low to High' },
  { id: 'price-hightolow', label: 'Price: High to Low' },
  { id: 'name-a-z', label: 'Name: A to Z' },
  { id: 'name-z-a', label: 'Name: Z to A' },
];

export const sortOptionsMap = {
  'price-lowtohigh': 'Price: Low to High',
  'price-hightolow': 'Price: High to Low',
  'name-a-z': 'Name: A to Z',
  'name-z-a': 'Name: Z to A',
};


export const addressFormControls=[
  {
    label:"Address",
    name:"address",
    placeholder:"Enter your address",
    componentType:"input",
    type:"text"
  },  
  {
    label:"City",
    name:"city",
    placeholder:"Enter your city",
    componentType:"input",
    type:"text"
  },
  {
    label:"State",
    name:"state",
    placeholder:"Enter your state",
    componentType:"input",
    type:"text"
  },
  {
    label:"Country",
    name:"country",
    placeholder:"Enter your country",
    componentType:"input",
    type:"text"
  },
  {
    label:"Zip Code",
    name:"zipCode",
    placeholder:"Enter your zip code",
    componentType:"input",
    type:"text"
  },
  {
    label:"Phone Number",
    name:"phoneNumber",
    placeholder:"Enter your phone number",
    componentType:"input",
    type:"text"
    },
  {
    label:"Email",
    name:"email",
    placeholder:"Enter your email",
    componentType:"input",
    type:"email"
  },
  {
  label: "Notes",
  name: "notes",  
  placeholder: "Enter your notes",
  componentType: "textarea",
  type: "text",
  },
]


export const contactFormControls = [
  {
    name: 'name',
    label: 'Full Name',
    placeholder: 'Enter your full name',
    componentType: 'input',
    type: 'text',
  },
  {
    name: 'email',
    label: 'Email Address',
    placeholder: 'Enter your email address',
    componentType: 'input',
    type: 'email',
  },
  {
    name: 'message',
    label: 'Your Message',
    placeholder: 'Write your message here...',
    componentType: 'textarea',
  },
];