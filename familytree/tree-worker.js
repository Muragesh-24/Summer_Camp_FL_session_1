let nodes = [];
let edges = [];
let searchIndex = [];

const NODE_GAP_X = 230;
const NODE_GAP_Y = 135;

self.onmessage = function (event) {
  const { type, payload } = event.data;

  try {
    if (type === "INIT") {
      self.postMessage({
        type: "PROGRESS",
        payload: {
          message: "Worker: normalizing tree..."
        }
      });

      const root = normalizeTree(payload);

      self.postMessage({
        type: "PROGRESS",
        payload: {
          message: "Worker: calculating full tree layout..."
        }
      });

      const graph = buildFullTreeLayout(root);

      self.postMessage({
        type: "READY",
        payload: graph
      });
    }

    if (type === "SEARCH") {
      const query = String(payload || "").trim().toLowerCase();

      if (!query) {
        self.postMessage({
          type: "SEARCH_RESULT",
          payload: {
            nodeId: null
          }
        });
        return;
      }

      const found = searchIndex.find((item) => {
        return item.name.includes(query) || item.roll.includes(query);
      });

      self.postMessage({
        type: "SEARCH_RESULT",
        payload: {
          nodeId: found ? found.id : null
        }
      });
    }
  } catch (error) {
    self.postMessage({
      type: "ERROR",
      payload: {
        message: error.message || "Unknown worker error"
      }
    });
  }
};

function normalizeTree(data) {
  if (Array.isArray(data)) {
    return {
      name: "IITK Family Tree",
      children: data
    };
  }

  if (!data || typeof data !== "object") {
    return {
      name: "IITK Family Tree",
      children: []
    };
  }

  return data;
}

function parseNameAndRoll(fullName) {
  const text = String(fullName || "Unknown").trim();

  const lastDash = text.lastIndexOf("-");

  if (lastDash === -1) {
    return {
      name: text,
      roll: ""
    };
  }

  return {
    name: text.slice(0, lastDash).trim(),
    roll: text.slice(lastDash + 1).trim()
  };
}

function buildFullTreeLayout(root) {
  nodes = [];
  edges = [];
  searchIndex = [];

  let nextLeafX = 0;
  let maxDepth = 0;

  function dfs(node, depth, parentId) {
    const id = nodes.length;

    const parsed = parseNameAndRoll(node.name);
    const children = Array.isArray(node.children) ? node.children : [];

    const currentNode = {
      id,
      x: 0,
      y: depth * NODE_GAP_Y,
      name: parsed.name,
      roll: parsed.roll,
      rawName: String(node.name || "Unknown"),
      childCount: children.length
    };

    nodes.push(currentNode);

    searchIndex.push({
      id,
      name: parsed.name.toLowerCase(),
      roll: parsed.roll.toLowerCase()
    });

    if (parentId !== null) {
      edges.push({
        from: parentId,
        to: id
      });
    }

    maxDepth = Math.max(maxDepth, depth);

    if (children.length === 0) {
      currentNode.x = nextLeafX * NODE_GAP_X;
      nextLeafX++;
    } else {
      const childIds = [];

      for (const child of children) {
        const childId = dfs(child, depth + 1, id);
        childIds.push(childId);
      }

      const firstChild = nodes[childIds[0]];
      const lastChild = nodes[childIds[childIds.length - 1]];

      currentNode.x = (firstChild.x + lastChild.x) / 2;
    }

    return id;
  }

  dfs(root, 0, null);

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const node of nodes) {
    minX = Math.min(minX, node.x);
    maxX = Math.max(maxX, node.x);
    minY = Math.min(minY, node.y);
    maxY = Math.max(maxY, node.y);
  }

  const padding = 400;

  for (const node of nodes) {
    node.x = node.x - minX + padding;
    node.y = node.y - minY + padding;
  }

  return {
    nodes,
    edges,
    width: maxX - minX + padding * 2,
    height: maxY - minY + padding * 2,
    maxDepth
  };
}