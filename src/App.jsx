import { useState } from 'react';
import { useEffect } from 'react';
import { TreeNode } from './components/TreeNode';

function App() {
    const [content, setContent] = useState({});

    useEffect(() => {
        fetch('/data.json')
            .then(res => res.json())
            .then(data => setContent(data));
    }, []);

    if (!content.root) return <div>Loading...</div>;

    return (
        <>
            <h1>Hello 👀</h1>
            

            {/* movies */}
            <TreeNode name='movies' node={content.root.movies} />

            {/* comics */}
            <TreeNode name='comics' node={content.root.comics} />
        </>
    );
}

export default App;
