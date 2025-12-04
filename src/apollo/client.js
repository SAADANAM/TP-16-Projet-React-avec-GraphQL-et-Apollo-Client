import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';

// Configure HTTP link for GraphQL API
const httpLink = createHttpLink({
  uri: 'http://localhost:8082/graphql',
  credentials: 'include',
});

// Initialize Apollo Client
export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'network-only',
    },
    query: {
      fetchPolicy: 'network-only',
    },
  },
});