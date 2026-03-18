import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as supertest from 'supertest';
import { AppModule } from './../src/app.module.js';

describe('AuthController (e2e)', () => {
  let app: INestApplication;
  const request = (supertest as any).default || supertest;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  describe('/auth/login (POST)', () => {
    it('should return 201 and access_token for valid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({ username: 'john', password: 'changeme' })
        .expect(201)
        .expect((res: any) => {
          expect(res.body).toHaveProperty('access_token');
        });
    });

    it('should return 401 for wrong credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({ username: 'john', password: 'wrong' })
        .expect(401);
    });
  });

  afterAll(async () => {
    await app.close();
  });
});
