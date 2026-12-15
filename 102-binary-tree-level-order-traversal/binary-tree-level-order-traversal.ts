/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */

function levelOrder(root: TreeNode | null): number[][] {
    if (!root) return []

    let level: TreeNode[] = [root]
    const output: number[][] = []

    while (level.length) {
        output.push(level.map((node) => node.val))

        const next: TreeNode[] = []
        for (const node of level) {
            if (node.left) next.push(node.left)
            if (node.right) next.push(node.right)
        }
        level = next
    }

    return output
};