import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = process.env.MONGODB_DB || 'SpotifyAula';

let client;
let db;

function createInMemoryStub() {
	const data = {};
	return {
		collection(name) {
			if (!data[name]) data[name] = [];
			return {
				find() {
					const arr = data[name].slice();
					return { toArray: async () => arr };
				},
				insertMany: async (docs) => {
					data[name].push(...docs);
					return { insertedCount: docs.length };
				},
				insertOne: async (doc) => {
					data[name].push(doc);
					return { insertedId: doc._id ?? (data[name].length - 1) };
				},
			};
		},
	};
}

async function connectWithFallback() {
	try {
		client = new MongoClient(uri, { useUnifiedTopology: true });
		await client.connect();
		db = client.db(dbName);
		console.log('Conexão com o MongoDB estabelecida com sucesso!');
	} catch (error) {
		console.error('Falha ao conectar ao MongoDB:', error.message);
		console.warn('Usando fallback: banco em memória (apenas para desenvolvimento).');
		db = createInMemoryStub();
	}
}

await connectWithFallback();

export { db };

