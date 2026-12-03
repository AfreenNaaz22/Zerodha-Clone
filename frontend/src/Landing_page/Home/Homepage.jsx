import React from 'react';
import Hero from './Hero';
import Pricing from './Pricing';
import Stats from './Stats';
import Awards from './Awards';
import Education from './Education';
import Open_account from '../Open_account';

function Homepage() {
    return (
        <>
            <Hero />
            <Awards />
            <Stats />
            <Pricing />
            <Education />
            <Open_account />
        </>
    );
}

export default Homepage;