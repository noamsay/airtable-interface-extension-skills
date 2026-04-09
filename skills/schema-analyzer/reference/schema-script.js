// Airtable Scripting Extension — Schema Export
// Paste this into a Scripting Extension in the customer's base and click Run.
// Copy the entire JSON output and paste it into Cowork.

let schema = {
    baseId: base.id,
    baseName: base.name,
    tables: []
};

for (let table of base.tables) {
    let tableInfo = {
        id: table.id,
        name: table.name,
        description: table.description || null,
        fields: []
    };

    for (let field of table.fields) {
        let fieldInfo = {
            id: field.id,
            name: field.name,
            type: field.type,
            description: field.description || null,
        };

        if (field.options) {
            fieldInfo.options = field.options;
        }

        tableInfo.fields.push(fieldInfo);
    }

    schema.tables.push(tableInfo);
}

output.text(JSON.stringify(schema, null, 2));
