/**
 * Четыре обхода дерева без рекурсии.
 *
 * Все функции принимают абстрактный узел, а не конкретный класс дерева.
 * Внутри используется только цикл и явный стек/очередь — ни одна функция
 * не вызывает саму себя, поэтому глубина дерева ограничена размером кучи,
 * а не размером стека вызовов.
 *
 * Обозначения:
 *   n — число узлов,
 *   h — высота дерева,
 *   w — максимальная ширина дерева (наибольшее число узлов на уровне).
 *
 * Сложность:
 *   BFS        O(n) времени, O(w) дополнительной памяти;
 *   Preorder   O(n) времени, O(h) дополнительной памяти;
 *   Inorder    O(n) времени, O(h) дополнительной памяти (только binary);
 *   Postorder  O(n) времени, O(h) дополнительной памяти.
 */

import type { BinaryNodeLike, TreeNodeLike } from './node.js';
import { Queue } from './queue.js';

/** Кадр стека: узел и номер следующего необработанного потомка. */
interface Frame<T> {
    node: TreeNodeLike<T>;
    nextChild: number;
}

/**
 * Обход в ширину (BFS, level order).
 *
 * Очередь работает по принципу FIFO: узел попадает в неё, когда обработан
 * его родитель, поэтому все узлы уровня d стоят в очереди раньше узлов
 * уровня d + 1. Очередь реализована на связном списке: dequeue снимает
 * голову и не сохраняет ссылку на обработанный узел, поэтому в памяти
 * одновременно находится не больше w узлов.
 */
export function bfs<T>(root: TreeNodeLike<T>): T[] {
    const order: T[] = [];
    const queue = new Queue<TreeNodeLike<T>>();
    queue.enqueue(root);

    while (!queue.isEmpty) {
        const node = queue.dequeue() as TreeNodeLike<T>;
        order.push(node.value);

        for (const child of node.children) {
            queue.enqueue(child);
        }
    }

    return order;
}

/**
 * Обход в глубину, прямой порядок (Preorder): узел, затем его потомки
 * слева направо.
 *
 * В стеке лежат кадры { node, nextChild }. Узел выводится при первом
 * посещении (nextChild === 0), после чего в стек по одному добавляются его
 * потомки. Так в стеке одновременно находится только путь от корня, и
 * память составляет O(h) даже у дерева с большим числом потомков.
 */
export function preorder<T>(root: TreeNodeLike<T>): T[] {
    const order: T[] = [];
    const stack: Frame<T>[] = [{ node: root, nextChild: 0 }];

    while (stack.length > 0) {
        const frame = stack[stack.length - 1];

        if (frame.nextChild === 0) {
            order.push(frame.node.value);
        }

        if (frame.nextChild < frame.node.children.length) {
            const child = frame.node.children[frame.nextChild++];
            stack.push({ node: child, nextChild: 0 });
        } else {
            stack.pop();
        }
    }

    return order;
}

/**
 * Обход в глубину, симметричный порядок (Inorder): левое поддерево,
 * узел, правое поддерево.
 *
 * Определён только для двоичного дерева, поэтому принимает BinaryNodeLike.
 * Спускаемся по левым ссылкам, складывая узлы в стек; когда левых потомков
 * больше нет, извлекаем узел, выводим его и переходим в правое поддерево.
 */
export function inorder<T>(root: BinaryNodeLike<T>): T[] {
    const order: T[] = [];
    const stack: BinaryNodeLike<T>[] = [];
    let current: BinaryNodeLike<T> | null = root;

    while (current !== null || stack.length > 0) {
        while (current !== null) {
            stack.push(current);
            current = current.left;
        }

        current = stack.pop() as BinaryNodeLike<T>;
        order.push(current.value);
        current = current.right;
    }

    return order;
}

/**
 * Обход в глубину, обратный порядок (Postorder): потомки слева направо,
 * затем сам узел.
 *
 * Двухстековый вариант («корень, правый, левый, затем перевернуть») требует
 * O(n) дополнительной памяти. Здесь используется один стек кадров: в кадре
 * хранится узел и индекс следующего потомка. Пока есть необработанные дети,
 * в стек кладётся очередной ребёнок; когда дети кончились, узел выводится и
 * кадр удаляется. В стеке в любой момент лежит только путь от корня, поэтому
 * дополнительная память — O(h).
 */
export function postorder<T>(root: TreeNodeLike<T>): T[] {
    const order: T[] = [];
    const stack: Frame<T>[] = [{ node: root, nextChild: 0 }];

    while (stack.length > 0) {
        const frame = stack[stack.length - 1];

        if (frame.nextChild < frame.node.children.length) {
            const child = frame.node.children[frame.nextChild++];
            stack.push({ node: child, nextChild: 0 });
        } else {
            order.push(frame.node.value);
            stack.pop();
        }
    }

    return order;
}
