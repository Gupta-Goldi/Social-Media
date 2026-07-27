
import swaggerJsdoc from 'swagger-jsdoc';
export default swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Social Media API', version: '1.0.0' }
  },
  apis: ['./src/routes/*.js']
});
