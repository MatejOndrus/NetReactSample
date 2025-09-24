import ArticleList from '../features/articles/components/ArticleList';
import BasicPageLayout from '../layouts/BasicPageLayout';

const Blog = () => {
    return (
        <BasicPageLayout heading="Blog">
            <ArticleList />
        </BasicPageLayout>
    );
};

export default Blog;
