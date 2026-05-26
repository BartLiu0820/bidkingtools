const fs = require('fs');
const path = require('path');

function decodeBase64File(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    return Buffer.from(content, 'base64').toString('utf8');
}

const baseDir = 'd:/程序文件/竞拍之王/StreamingAssets/Tables';

// Load Item Data
const itemRaw = decodeBase64File(path.join(baseDir, 'Item.txt'));
const itemLines = itemRaw.split('\n').filter(line => line.trim());
const items = itemLines.map(line => {
    const cols = line.split('\t').map(c => c.trim());
    return {
        id: cols[0],
        name: cols[1],
        quality: parseInt(cols[4]),
        value: parseInt(cols[5]),
        typeTags: cols[3]
    };
});

// Load BidMap Data
const bidMapRaw = decodeBase64File(path.join(baseDir, 'BidMap.txt'));
const bidMapLines = bidMapRaw.split('\n').filter(line => line.trim());
const bidMaps = bidMapLines.map(line => {
    const cols = line.split('\t').map(c => c.trim());
    return {
        id: cols[0],
        name: cols[1],
        mapId: cols[7],
        itemTypeTags: cols[13], // e.g. [[1,101,1]]
        priceDistribution: cols[19], // e.g. [2000,1600,1300,1100,0]
        qualityDistribution: cols[20]
    };
});

const data = {
    items,
    bidMaps,
    qualityNames: {
        0: '白',
        11: '绿',
        22: '蓝',
        33: '紫',
        44: '橙',
        55: '红'
    },
    categoryNames: {
        101: '家居日用',
        102: '医疗用品',
        103: '时尚潮流',
        104: '武器装备',
        105: '矿物珠宝',
        106: '文玩古董',
        107: '数码电子',
        108: '交通工具',
        109: '食品烹饪',
        110: '书籍绘画',
        100: '特殊藏品'
    }
};

fs.writeFileSync('game_data.json', JSON.stringify(data, null, 2));
console.log('Data exported to game_data.json');
