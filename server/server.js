import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";


const users = [
  {
    id: 1,
    name: "Alice",
    age: 30,
    isMarried: false,
  },
  {
    id: 2,
    name: "Bob",
    age: 25,
    isMarried: true,
  },
  {
    id: 3,
    name: "Charlie",
    age: 35,
    isMarried: false,
  },
];


const typeDefs = `#graphql
  type Query {
    hello: String
    getUsers: [User]
    getUserById(id: ID!): User
  }

  type Mutation {
    createUser(name: String!, age: Int!, isMarried: Boolean!): User
  }

  type User {
    id: ID!
    name: String!
    age: Int!
    isMarried: Boolean!
  }
`;

const resolvers = {
  Query: {
    hello: () => "Hello world!",
    getUsers: () => {
      return users;
    },
    getUserById: (_, { id }) => {
      return users.find((user) => user.id === parseInt(id));
    },
  },


  Mutation: {
    createUser: (_, { name, age, isMarried }) => {
      const newUser = {
        id: (users.length + 1).toString(),
        name,
        age,
        isMarried,
      };
      users.push(newUser);
      return newUser;
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000, path: "/graphql" },  
});

console.log(`🚀  Server ready at: ${url}`);