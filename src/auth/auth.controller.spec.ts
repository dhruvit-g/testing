import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          // We provide a mock instead of the real service
          // to avoid needing JwtService dependencies here.
          useValue: {
            login: jest.fn().mockResolvedValue({ access_token: 'fake_token' }),
            validateUser: jest
              .fn()
              .mockResolvedValue({ id: 1, username: 'john' }),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('login', () => {
    it('should return a token', async () => {
      const loginDto = { username: 'john', password: '123' };
      const result = await controller.login(loginDto);

      expect(result).toEqual({ access_token: 'fake_token' });
      expect(service.login).toHaveBeenCalled();
    });
  });
});
