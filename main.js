import chalk from 'chalk';
import validator from 'validator';


function validateEmail(email) {
    if (validator.isEmail(email)){
        console.log(chalk.green(`${email} est validé`));
    }else{
        console.log(chalk.bgRedBright(`${email} est mal formaté`));
    }

};

validateEmail("foobar.com");
validateEmail("foo@bar.com")

