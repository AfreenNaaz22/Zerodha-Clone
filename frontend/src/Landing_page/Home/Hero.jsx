import React from 'react';

function Hero() {
    return ( 
        <div className='container' p-5>
            <div className='row'>
                <img src="media/images/homeHero.png" alt="homeHero" className='mb-5' />
                <h1 className='mt-5 text-center'>Invest in Everything</h1>
                <p className='text-center'>Online platform to invest in stocks, dereivatives and mutual funds.</p>
                <button className='p-2 btn btn-primary fs-6 mt-5' style={{width:"16%" , margin:"0 auto"}}>Signup Now</button>
            </div>

        </div>
     );
}

export default Hero;
