const parsePGN = (pgnText) => {
  const gameBlocks = pgnText.trim().split(/\n\n(?=\[Event)/);
  const parsedGames = [];

  gameBlocks.forEach((block) => {
    const lines = block.split('\n');
    const headers = {};
    let moveText = '';

    lines.forEach((line) => {
      const headerMatch = line.match(/\[(\w+)\s+"(.*)"\]/);
      if (headerMatch) {
        headers[headerMatch[1]] = headerMatch[2];
      } else if (line.trim() && !line.startsWith('[')) {
        moveText += line + ' ';
      }
    });

    // Parse moves
    const moves = [];
    const movePattern = /\d+\.\s*([^\s]+)(?:\s+([^\s]+))?/g;
    let match;

    while ((match = movePattern.exec(moveText)) !== null) {
      if (match[1] && !match[1].match(/^[01][-/]|^\*/)) {
        moves.push({ white: match[1], black: match[2] || null });
      }
    }

    if (Object.keys(headers).length > 0) {
      parsedGames.push({ headers, moves });
    }
  });

  return parsedGames;
};

export default parsePGN;
