import Joke from '../features/fun/components/Joke';
import BasicPageLayout from '../layouts/BasicPageLayout';

const Home = () => {
    return (
        <BasicPageLayout heading="Home">
            <Joke></Joke>
        </BasicPageLayout>
    );
};

export default Home;
