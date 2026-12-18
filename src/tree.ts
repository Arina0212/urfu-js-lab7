/**
 * Два конкретных дерева, на которых работают общие обходы.
 *
 * Tree        — дерево с произвольным числом потомков (BFS/Preorder/Postorder).
 * BinaryTree  — двоичное дерево, для которого дополнительно определён Inorder.
 *
 * Обе структуры хранят ссылку на родителя, поэтому отношение «родитель —
 * потомок/потомки» представлено в обе стороны: от родителя к детям через
 * children/left/right и от ребёнка к родителю через parent.
 */

import { BinaryTreeNode, TreeNode } from './node.js';
import { bfs, inorder, postorder, preorder } from './traversals.js';

export class Tree<T> {
    readonly root: TreeNode<T>;
    private nodes = 1;

    constructor(rootValue: T) {
        this.root = new TreeNode(rootValue);
    }

    /** Количество узлов дерева. */
    get size(): number {
        return this.nodes;
    }

    addChild(parent: TreeNode<T>, value: T): TreeNode<T> {
        const child = parent.addChild(value);
        this.nodes++;
        return child;
    }

    bfs(): T[] {
        return bfs(this.root);
    }

    preorder(): T[] {
        return preorder(this.root);
    }

    postorder(): T[] {
        return postorder(this.root);
    }
}

export class BinaryTree<T> {
    readonly root: BinaryTreeNode<T>;
    private nodes = 1;

    constructor(rootValue: T) {
        this.root = new BinaryTreeNode(rootValue);
    }

    /** Количество узлов дерева. */
    get size(): number {
        return this.nodes;
    }

    addLeft(parent: BinaryTreeNode<T>, value: T): BinaryTreeNode<T> {
        const child = parent.addLeft(value);
        this.nodes++;
        return child;
    }

    addRight(parent: BinaryTreeNode<T>, value: T): BinaryTreeNode<T> {
        const child = parent.addRight(value);
        this.nodes++;
        return child;
    }

    bfs(): T[] {
        return bfs(this.root);
    }

    preorder(): T[] {
        return preorder(this.root);
    }

    inorder(): T[] {
        return inorder(this.root);
    }

    postorder(): T[] {
        return postorder(this.root);
    }
}
