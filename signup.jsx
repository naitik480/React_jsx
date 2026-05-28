import Card from './card';
import Input from './input';
import Button from './button';
import Header from './heading';
import Para from './paragraph';

const Signup = () =>{
    return(

       
        <Card id='signup'>

            <Header id='y' text='SIGN UP'></Header>

       <Input id='u1' type='text' text="👤Username"/>
       <Input id='e1' type='email' text="📧 E-mail"/>
        <Input id='p1'  type='password' text="🔒Password"/>
        <Input  id='cp1'  type='password' text="🔒confirm password"/>
     
        <Button id='acc1' text='CREATE ACCOUNT'></Button>
        
        <para id='p1'>Already have an account?Login here.</para>
        
       </Card> 

    )


}
export default Signup;