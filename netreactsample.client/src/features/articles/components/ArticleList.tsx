import { useEffect, useState } from 'react';
import type { FunctionComponent } from 'react';
import { useAuthContext } from "../../../context/AuthContext";

const ArticleList: FunctionComponent = () => {
    const authContext = useAuthContext();
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        populateArticles();
    }, [authContext.loading]);

    if (authContext.loading || loading) {
        return (
            <div>
                Loading articles...
            </div>
        );
    }

    const logged = authContext.email != "";

    return (
        <div>
            {articles.map((article) => (
                <>
                    <p>
                        {article.text}
                        <br />
                        {logged ? (
                            <span> Author: {article.author}</span>
                        ) : (
                            <span>Login to show author</span>
                        )}
                    </p>
                    <br/>
                </>
            ))}
        </div>
    );

    async function populateArticles() {
        if (authContext.loading) {
            return;
        }

        setLoading(true);
        //setError(null); // ToDo

        try {
            const response = await fetch('/api/article');
            if (!response.ok) {
                throw new Error('Failed to fetch articles');
            }
            const data = await response.json();
            setArticles(data);
        } catch (err) {
            //setError(err.message); // ToDo
        } finally {
            setLoading(false);
        }
    };
};

export default ArticleList;
