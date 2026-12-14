import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomeLayOut from './LayOut/HomeLayOut'
import Home from './Components/Home/Home'
import ShopLayOut from './LayOut/ShopLayOut'
import Shop from './Components/Shop/Shop'
import VendorformLayout from './LayOut/VendorformLayout'
import Details from './Components/VendorRegister/VendorForm'
import DealsLayOut from './LayOut/DealsLayOut'
import Deals from './Components/Deals/Deals'
import MarketoLogin from './Components/SignIn/Sign'
import AuthLayOut from './LayOut/AuthLayOut'
import MarketoSignup from './Components/SignUp/SignUp'
import VendorUplodedProductLayout from './LayOut/VendorUplodedProductLayout'
import ProductUploadForm from './Components/ProductUploadForm/ProductUploadForm'
import ProductContextProvider from './Components/ProductUploadForm/ProductContextProvider'

import ProductDetails from './Components/ProductDetails/ProductDetails'
import About from './Components/About/About'
import VendorContextProvider from './Components/VendorRegister/VendorContextProvider'
import VendorLogin from './Components/VendorLogin/VendorLogin'
import VendorProgram from './Components/SellOnMarketoPage/SellOnMarketoPage'
import NewArrivals from './Components/NewArrivals/NewArrivals'
import ShopCateGoryContextProvider from './Components/ShopCategoryContext/ShopCateGoryContextProvider'
import VendorDashBoardLayOut from './LayOut/VendorDashBoardLayOut'
import { Router } from 'lucide-react'
import VendorDashBoard from './Components/VendorDashBoard/VendorDashBoard'
import ShopCartLayOut from './LayOut/ShopCartLayOut'
import ShopCart from './Components/ShopCart/ShopCart'
import ShopCartProvider from './Components/ShopCartContexTProvider/ShopCartProvider'
import PaymentSuccess from './Components/PaymentTransaction/Success'
import PaymentCancel from './Components/PaymentTransaction/PaymentCancel'
import UserLayOut from './LayOut/UserLayOut'
import User_dashboard from './Components/User_Account/User_dashboard'
import ProtectedRouter from './Components/protectedRouter/ProtectedRouter'
import PersonalDetails from './Components/User_Account/Personal_details'






function App() {
  const [count, setCount] = useState(0);

  return (
     <>
     <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomeLayOut/>} >
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>}/>
          <Route path='/vendor-login' element={<VendorLogin/>}/>
          <Route path='/sell-on-markerto' element={<VendorProgram/>}/>
          <Route path='/new-arrivals' element={<ShopCateGoryContextProvider><NewArrivals/></ShopCateGoryContextProvider>}/>
          <Route path="/success" element={<PaymentSuccess/>}/>
          <Route path='/cancel' element={<PaymentCancel/>}/>
        
           
        </Route>
        <Route path="/shop" element={<ShopLayOut/>} >
         <Route path='/shop' element={<ShopCateGoryContextProvider><Shop/> </ShopCateGoryContextProvider>}/>
         <Route path='/shop/product-details/:id' element={<ProductDetails/>}/>
        
        </Route>
        <Route path='/vendor' element={<VendorformLayout/>}>
        <Route path='/vendor/vendor-register' element={<VendorContextProvider><Details/></VendorContextProvider>}/>
        
         
         
        </Route>
        <Route path='/deals' element={<DealsLayOut/>} >
        <Route path='/deals/deals-products' element={<Deals/>}/>
          
        </Route>    
        {/* vendor uploaded product layOut */}
        <Route path="/vendor-upload-product-form" element={<ProtectedRouter><VendorUplodedProductLayout/></ProtectedRouter>}>
         <Route path="/vendor-upload-product-form" index element={<ProductUploadForm/>}/>
        </Route>
         {/* auth  */}
         <Route path="/auth" element={<AuthLayOut/>}>
          <Route path="/auth/signin" element={<MarketoLogin/>}/>
          <Route path='/auth/signup' element={<MarketoSignup/>}/>
         </Route>
         {/* vendeor Dashboard */}
         <Route path="/vendor-dashboard" element={<VendorDashBoardLayOut/>}>

        <Route path="/vendor-dashboard" element={<VendorDashBoard/>}/>

         </Route>
         <Route path='/user-dashboard' element={<ProtectedRouter><UserLayOut/></ProtectedRouter>}>
         <Route path='/user-dashboard/user' element={<User_dashboard/>} />
         <Route path='/user-dashboard/account' element={<PersonalDetails/>} />
       
        
         </Route>

         <Route path="/shop-cart" element={<ShopCartProvider><ShopCartLayOut/></ShopCartProvider>}>
          
          <Route path='/shop-cart' element={<ShopCart/>}/>
          
          
         
         </Route>
         
      </Routes>
     </BrowserRouter>
     </>
  )
}

export default App
