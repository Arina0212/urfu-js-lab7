export interface TreeNodeLike<T> {
    readonly value: T;
    readonly children: readonly TreeNodeLike<T>[];
}

export interface BinaryNodeLike<T> {
    readonly value: T;
    readonly left: BinaryNodeLike<T> | null;
    readonly right: BinaryNodeLike<T> | null;
}

export class TreeNode<T> implements TreeNodeLike<T> {
    readonly children: TreeNode<T>[] = [];

    constructor(
        public value: T,
        public parent: TreeNode<T> | null = null,
    ) {}

    addChild(value: T): TreeNode<T> {
        const child = new TreeNode(value, this);
        this.children.push(child);
        return child;
    }

    get isLeaf(): boolean {
        return this.children.length === 0;
    }
}

export class BinaryTreeNode<T> implements TreeNodeLike<T>, BinaryNodeLike<T> {
    readonly children: BinaryTreeNode<T>[] = [];
    left: BinaryTreeNode<T> | null = null;
    right: BinaryTreeNode<T> | null = null;

    constructor(
        public value: T,
        public parent: BinaryTreeNode<T> | null = null,
    ) {}

    addLeft(value: T): BinaryTreeNode<T> {
        if (this.left !== null) {
            throw new Error(`У узла "${String(this.value)}" уже есть левый потомок`);
        }

        const child = new BinaryTreeNode(value, this);
        this.left = child;
        this.children.unshift(child);
        return child;
    }

    addRight(value: T): BinaryTreeNode<T> {
        if (this.right !== null) {
            throw new Error(`У узла "${String(this.value)}" уже есть правый потомок`);
        }

        const child = new BinaryTreeNode(value, this);
        this.right = child;
        this.children.push(child);
        return child;
    }

    get isLeaf(): boolean {
        return this.left === null && this.right === null;
    }
}
