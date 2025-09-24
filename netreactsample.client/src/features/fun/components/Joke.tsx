import { useEffect, useState } from 'react';
import type { FunctionComponent } from 'react';

const Joke: FunctionComponent = () => {
    const [joke, setJoke] = useState('');

    useEffect(() => {
        populateJokeData();
    }, []);

    if (joke == '') {
        return <p>Loading joke...</p>
    } else {
        return <p>{joke}</p>
    }

    async function populateJokeData() {
        const response = await fetch('api/joke');
        if (response.ok) {
            const data = await response.json();
            setJoke(data.joke);
        }
    }
};

export default Joke;
