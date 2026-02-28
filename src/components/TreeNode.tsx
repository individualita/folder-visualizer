// @ts-nocheck

import { useState } from 'react';
import './TreeNode.css';

export function TreeNode({ node, name }) {
    const [isOpen, setIsOpen] = useState(false);

    //является ли node папкой.
    const isFolder = node.type === 'folder';

    //папка раскрыта
    const isExpandedFolder = isFolder && isOpen;
    //есть вложенности
    const childrenArray = Object.entries(node.children || {});


    //логика иконок
    const ICONS = {
        FOLDER_OPEN: '📂',
        FOLDER_CLOSED: '📁',
        FILE_ICON: '📄',
    };

    function getIcon(isFolder, isOpen) {
        if (!isFolder) return ICONS.FILE_ICON;
        return isOpen ? ICONS.FOLDER_OPEN : ICONS.FOLDER_CLOSED;
    }

    const icon = getIcon(isFolder, isOpen);

    return (
        <div className='tree-node'>
            <div
                className={`tree-item ${isFolder ? 'folder' : 'file'}`}
                onClick={() => isFolder && setIsOpen(!isOpen)}
            >
                <span className='icon'>{icon}</span>
                {name}
            </div>

            {/* если это папка и она сейчас открыта — показываем детей */}
            {isExpandedFolder && (
                <div className='children'>
                    {childrenArray.map(([childName, childNode]) => (
                        <TreeNode
                            key={childName}
                            name={childName}
                            node={childNode}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
