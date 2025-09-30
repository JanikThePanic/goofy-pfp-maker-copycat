

// Pfps should be mirroable aka symetric about y so i should just randomly generate half of it and mirror it
function generateHalfPfp(cols, rows) {
    const halfCols = Math.ceil(cols / 2);
    let pfp = [];

    for (let r = 0; r < rows; r++) {
        let row = [];
        for (let c = 0; c < halfCols; c++) {
            // Randomly decide to fill the cell or not
            row.push(Math.random() > 0.5 ? 1 : 0);
        }
        pfp.push(row);
    }

    return pfp;
}

function mirrorPfp(halfPfp) {
    // For each row in the halfPfp, we want to mirror it horizontally to make a symmetric row.
    const mirroredPfp = halfPfp.map(row => {
        // If the row has an odd number of columns, we don't want to duplicate the center cell.
        // So, we slice off the last element if the row length is odd.
        // row.length % 2 === 1 means odd, so row.length - (row.length % 2) gives us the index to slice up to.
        const mirroredPart = row.slice(0, row.length - (row.length % 2)).reverse();
        // Concatenate the original row with its mirrored part to form the full symmetric row.
        return row.concat(mirroredPart);
    });
    // Return the fully mirrored pfp.
    return mirroredPfp;
}

function loadPfp(h, w) {
    console.log(`Loading pfp with height: ${h}, width: ${w}`);
    let bgColor;
    let primearyColor;

    bgColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    primearyColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');

    // Find the table from the DOM
    const table = document.getElementById('editableTable');
    
    // Make pfp
    const halfPfp = generateHalfPfp(w, h);
    const fullPfp = mirrorPfp(halfPfp);
    console.log(fullPfp);
    
    // Empty the table
    table.innerHTML = '';

    // Populate the table based on the pfp array
    fullPfp.forEach(row => {
        const tr = document.createElement('tr');
        row.forEach(cell => {
            const td = document.createElement('td');
            td.style.width = '40px';
            td.style.height = '40px';
            td.style.backgroundColor = cell === 1 ? primearyColor : bgColor;
            tr.appendChild(td);
        });
        table.appendChild(tr);
    });
}

function saveTableAsPng() {
    const table = document.getElementById('editableTable');
    const rows = table.rows;
    if (!rows.length) {
        alert('No PFP to save!');
        return;
    }
    const cellWidth = 40;
    const cellHeight = 40;
    const height = rows.length;
    const width = rows[0].cells.length;

    // Create a canvas
    const canvas = document.createElement('canvas');
    canvas.width = width * cellWidth;
    canvas.height = height * cellHeight;
    const ctx = canvas.getContext('2d');

    // Draw each cell
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const cell = rows[y].cells[x];
            ctx.fillStyle = cell.style.backgroundColor || '#ffffff';
            ctx.fillRect(x * cellWidth, y * cellHeight, cellWidth, cellHeight);
        }
    }

    // Download as PNG
    const link = document.createElement('a');
    link.download = 'pfp.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}
