import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';

describe('AuthService', () => {
  let service: AuthService;
  // Type as jest.Mocked to allow access to .toHaveBeenCalled()
  let jwtService: jest.Mocked<JwtService>;

  beforeEach(async () => {
    // Define the mock object explicitly
    const mockJwtService = {
      sign: jest.fn().mockReturnValue('mock_token'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          // Use 'as unknown as JwtService' to kill the "Unsafe assignment" error
          useValue: mockJwtService as unknown as JwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    // Cast the retrieved instance to the Mocked type
    jwtService = module.get(JwtService) as jest.Mocked<JwtService>;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('login', () => {
    it('should return an access_token', async () => {
      const user = { id: 1, username: 'john' };
      const result = await service.login(user);

      expect(result).toHaveProperty('access_token', 'mock_token');
      // No more "Unsafe member access" because of the type casting above
      expect(jwtService.sign).toHaveBeenCalled();
    });
  });

  describe('validateUser', () => {
    it('should return user object if credentials are correct', async () => {
      const result = await service.validateUser('john', '123456');
      expect(result).toEqual({ id: 1, username: 'john' });
    });

    it('should throw UnauthorizedException for wrong credentials', async () => {
      await expect(service.validateUser('wrong', 'pass')).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });
});
