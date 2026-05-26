import Input from "./input1";
import Card from "./card1";
import Button from "./button1";


const Calculator = () =>{
    
    return(

        <>

        <Card id='cal' >
          
            <Input id='f' type='number' text='0'/>

            <Button id='a' text='AC' value=''/>
            <Button id='b' text='DEL' value='' />
            <Button id='c' text='%' value=''/>
            <Button id='d' text='+' value=''/>
            <Button id='e' text='7' value=''/>
            <Button id='g' text='8' value=''/>
            <Button id='h' text='9' value='' />
            <Button id='i' text='*' value=''/>
            <Button id='j' text='4' value=''/>
            <Button id='k' text='5' value=''/>
            <Button id='l' text='6' value=''/>
            <Button id='m' text='-' value='' />
            <Button id='n' text='1' value=''/>
            <Button id='o' text='2' value=''/>
            <Button id='p' text='3' value=''/>
            <Button id='q' text='+' value=''/>
            <Button id='r' text='0' value='' />
            <Button id='s' text='.' value=''/>
            <Button id='t' text='=' value=''/>
           





        </Card>
    </>
 );      
    
}

export default Calculator;

