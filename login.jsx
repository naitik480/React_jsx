import Card from './card';
import Input from './input';
import Button from './button';
import Header from './heading';
import Para from './paragraph';


const Login =() =>{
    return(


        <Card id='login'>

         {/* <div id='logo'>

         </div> */}

            <Header id='x'text='LOGIN'></Header>

       
       <Input id='u' type='text' text="👤Username"/>
        <Input  id='p' type='password' text="🔒password"/>
        <Input  id='c' type='checkbox'/>
        <para id='a'>Remember me</para>
      
    

        <Button id='acc' text='LOGIN'></Button>
       
       

        <para id='b'>Forgot Username/Password?</para>





        </Card>










    )
}
export default Login;