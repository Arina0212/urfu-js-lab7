interface QueueNode<T> {
    value: T;
    next: QueueNode<T> | null;
}

export class Queue<T> {
    private head: QueueNode<T> | null = null;
    private tail: QueueNode<T> | null = null;
    private length = 0;

    get size(): number {
        return this.length;
    }

    get isEmpty(): boolean {
        return this.length === 0;
    }

    enqueue(value: T): void {
        const node: QueueNode<T> = { value, next: null };

        if (this.tail === null) {
            this.head = node;
        } else {
            this.tail.next = node;
        }

        this.tail = node;
        this.length++;
    }

    dequeue(): T | undefined {
        if (this.head === null) return undefined;

        const node = this.head;
        this.head = node.next;
        this.length--;

        if (this.head === null) {
            this.tail = null;
        }

        return node.value;
    }
}
